import { has, setWith } from 'es-toolkit/compat';
import { isFunction } from 'es-toolkit/predicate';
import { isArray, isExist, isObject, omit } from '../utils';
import { SUBMIT_STATUS } from './constants';
import type Control from './control';
import type { FieldState, FormProps, ValidateOptions } from './interface';
import type {
  FieldError,
  FormValidateFn,
  KeyType,
  ValidateFieldsErrors,
} from './interface-inner';
import { cloneDeep, get, iterativelyGetKeys, set } from './utils';

// form validate error
class ValidateError<
  FieldValue = any,
  FieldKey extends KeyType = string,
> extends Error {
  errors?: ValidateFieldsErrors<FieldValue, FieldKey> =
    {} as ValidateFieldsErrors<FieldValue, FieldKey>;

  constructor(errors?: ValidateFieldsErrors<FieldValue, FieldKey>) {
    super('form validate error, get errors by error.errors');

    this.errors = errors;
  }
}
export type DeepPartial<T> = T extends object
  ? {
      [P in keyof T]?: DeepPartial<T[P]>;
    }
  : T;

/**
 * setFieldValue: setFieldsValue, setFieldValue, setFields
 * innerSetValue: such as Input change
 * reset： 重置
 */
export type NotifyType = 'setFieldValue' | 'reset' | 'innerSetValue';

export type innerCallbackType =
  | 'onValuesChange'
  | 'onSubmit'
  | 'onChange'
  | 'onSubmitFailed';

export type StoreChangeInfo<T> = {
  prev: any;
  field?: T | T[];
  isFormList?: boolean;
  ignore?: boolean;
  changeValues?: {
    [key in KeyType]: unknown;
  };
  data?: {
    errors?: FieldError;
    warnings?: React.ReactNode;
    touched?: boolean;
  };
};

class Store<
  FormData = any,
  FieldValue = FormData[keyof FormData],
  FieldKey extends KeyType = keyof FormData & KeyType,
> {
  // 表示的 Form 的提交状态而非单个字段的提交状态。
  // 只有在触发表单 reset（原生 reset，而非当前的 resetFields） 时，才会回到  init 状态（目前没有支持 form.reset，所以没有这块逻辑）
  private submitStatus: (typeof SUBMIT_STATUS)[keyof typeof SUBMIT_STATUS] =
    SUBMIT_STATUS.INIT;

  private registerFields: Control<FormData, FieldValue, FieldKey>[] = [];

  // 所有 form item value 的变动，都会通知这里注册到的 watcher
  private registerWatchers: (() => void)[] = [];

  // 所有 form item 内部 errors, validating, touched 状态的变化，都会通知这里注册到的 watcher
  private registerStateWatchers: (() => void)[] = [];

  // 所有 form 整体 的变动，都会通知这里注册到的 watcher
  private registerFormWatchers: (() => void)[] = [];

  // 和formControl 的 touched属性不一样。 只要被改过的字段，这里就会存储。并且不会跟随formControl被卸载而清除。
  // reset 的时候清除
  private touchedFields: { [key: string]: unknown } = {};

  private store: Partial<FormData> = {};

  private initialValues: Partial<FormData> = {};

  private callbacks: Pick<
    FormProps<FormData, FieldValue, FieldKey>,
    innerCallbackType
  > & {
    onValidateFail?: (
      errors: { [key in FieldKey]: FieldError<FieldValue> },
      options?: ValidateOptions,
    ) => void;
  } = {};

  private notifyWatchers() {
    this.registerWatchers.forEach((item) => {
      item();
    });
  }

  // 注册监听全局状态的 watcher
  private notifyFormWatcher() {
    this.registerFormWatchers.forEach((item) => {
      item();
    });
  }

  private notifyStateWatchers() {
    this.registerStateWatchers.forEach((item) => {
      item();
    });
  }

  private triggerValuesChange(value: Partial<FormData>) {
    if (value && Object.keys(value).length) {
      const { onValuesChange } = this.callbacks;
      onValuesChange?.(value, this.getFields());
    }

    this.notifyWatchers();
  }

  private triggerTouchChange(value: Partial<FormData>) {
    if (value && Object.keys(value).length) {
      const { onChange } = this.callbacks;
      onChange?.(value, this.getFields());
    }
  }

  // 告知 form 状态改变，进行状态收集
  public innerCollectFormState = () => {
    this.notifyStateWatchers();
  };

  public innerSetCallbacks = (
    values: Pick<
      FormProps<FormData, FieldValue, FieldKey>,
      innerCallbackType
    > & {
      onValidateFail?: (
        errors: { [key in FieldKey]: FieldError<FieldValue> },
        options?: ValidateOptions,
      ) => void;
    },
  ) => {
    this.callbacks = values;
  };

  public registerFormWatcher = (item) => {
    this.registerFormWatchers.push(item);

    return () => {
      this.registerFormWatchers = this.registerFormWatchers.filter(
        (x) => x !== item,
      );
    };
  };

  public registerStateWatcher = (item) => {
    this.registerStateWatchers.push(item);

    return () => {
      this.registerStateWatchers = this.registerStateWatchers.filter(
        (x) => x !== item,
      );
    };
  };

  public registerWatcher = (item) => {
    this.registerWatchers.push(item);

    return () => {
      this.registerWatchers = this.registerWatchers.filter((x) => x !== item);
    };
  };

  // 收集所有control字段，并在组件卸载时移除
  public registerField = (item: Control<FormData, FieldValue, FieldKey>) => {
    this.registerFields.push(item);
    this.notifyWatchers();

    return () => {
      this.registerFields = this.registerFields.filter((x) => x !== item);
      this.notifyWatchers();
    };
  };

  // hasField为true时，只返回传入field属性的control实例
  // isFormList 目前只在校验时需要包含
  // TODO formlist 实现缺陷，待优化
  private getRegisteredFields = (
    hasField?: boolean,
    options?: { containFormList?: boolean },
  ): Control<FormData, FieldValue, FieldKey>[] => {
    if (hasField) {
      return this.registerFields.filter(
        (control) =>
          control.hasFieldProps() &&
          (options?.containFormList || !control.props?.isFormList),
      );
    }
    return this.registerFields;
  };

  // 获取props.field === field 的control组件。
  public getRegisteredField = (field?: FieldKey) => {
    return this.registerFields.filter((x) => x.props.field === field)[0];
  };

  // 通知所有的FormItem进行更新。
  // setFieldValue: 外部调用setFieldsValue (setFieldValue等)方法触发更新
  // innerSetValue: 控件例如Input，通过onChange事件触发的更新
  // reset：重置
  private notify = (type: NotifyType, info: StoreChangeInfo<FieldKey>) => {
    if (
      type === 'setFieldValue' ||
      (type === 'innerSetValue' && !info.ignore)
    ) {
      // type = reset时，在reset函数里处理
      // if info.field is a[0], get a.0
      this._pushTouchField(
        info.changeValues
          ? iterativelyGetKeys(info.changeValues)
          : this._getIterativelyKeysByField(info.field),
      );
    }
    this.registerFields.forEach((item) => {
      item.onStoreChange?.(type, {
        ...info,
        current: this.store,
      });
    });
  };

  public innerSetInitialValues = (values: Partial<FormData>) => {
    if (!values) return;
    this.initialValues = cloneDeep(values);

    Object.keys(values).forEach((field) => {
      set(this.store, field, values[field]);
    });
  };

  public innerSetInitialValue = (field: FieldKey, value: FieldValue) => {
    if (!field) return;
    this.initialValues[field as string] = value;
    // 组件在创建的时候，需要判断store里存的对应field的值是否生效。只要没有被操作过（touchedFields里不存在），就生效
    if (!this._inTouchFields(field)) {
      set(this.store, field, get(this.initialValues, field));
    }
  };

  private _getIterativelyKeysByField(field: FieldKey | FieldKey[]) {
    if (!field) {
      return [];
    }
    const fields = [].concat(field);
    const keys = fields
      .map((item) => iterativelyGetKeys(set({}, item, undefined)))
      .reduce((total, next) => {
        return total.concat(next);
      }, []);
    return [field, ...keys];
  }

  private _inTouchFields(field?: FieldKey) {
    const keys = this._getIterativelyKeysByField(field);

    // return fields.some((item) => has(fieldObj, item));

    return keys.some((item) => has(this.touchedFields, item));
  }

  private _popTouchField(field?: FieldKey | FieldKey[]) {
    if (field === undefined) {
      this.touchedFields = {};
    }
    const keys = this._getIterativelyKeysByField(field);
    this.touchedFields = omit(this.touchedFields, keys);
  }

  private _pushTouchField(field: FieldKey | FieldKey[]) {
    [].concat(field).forEach((key) => {
      setWith(this.touchedFields, key, undefined, Object);
    });
  }

  /**
   *
   * 内部使用，更新value，会同时触发onChange 和 onValuesChange
   * @options.isFormList  强制更新field对应的组件包括其子组件,form
   */
  public innerSetFieldValue = (
    field: FieldKey,
    value: FieldValue,
    options?: { isFormList?: boolean; ignore?: boolean },
  ) => {
    if (!field) return;
    const prev = cloneDeep(this.store);
    set(this.store, field, value);
    this.triggerValuesChange({
      [field]: value,
    } as unknown as Partial<FormData>);
    this.triggerTouchChange({ [field]: value } as unknown as Partial<FormData>);

    this.notify('innerSetValue', {
      prev,
      field,
      ...options,
      changeValues: { [field]: value },
    });
  };

  // 内部使用
  public innerGetStore = () => {
    return this.store;
  };

  // 目前返回提交状态，后续统一维护 errors,warnings 后，这里可进行拓展
  public innerGetStoreStatus = () => {
    return {
      submitStatus: this.submitStatus,
    };
  };

  // 内部使用，返回原始对象，注入到组件的 value 都从这里获取值，cloneDeep 后的值每次引用地址是不同的
  public innerGetFieldValue = (field: FieldKey) => {
    return get(this.store, field);
  };

  // 获取所有被操作过的字段
  public getTouchedFields = (): FieldKey[] => {
    return this.getRegisteredFields(true)
      .filter((item) => {
        return item.isTouched();
      })
      .map((x) => x.props.field);
  };

  // 外部调用设置表单字段值
  public setFieldValue = (field: FieldKey, value: FieldValue) => {
    if (!field) return;
    this.setFields({
      [field]: { value },
    } as any);
  };

  // 外部调用，设置多个表单控件的值
  public setFieldsValue = (values: DeepPartial<FormData>) => {
    if (isObject(values)) {
      const fields = Object.keys(values);
      const obj = {} as {
        [field in FieldKey]: {
          value?: FieldValue;
          error?: FieldError<FieldValue>;
        };
      };
      fields.forEach((field) => {
        obj[field] = {
          value: values[field],
        };
      });
      this.setFields(obj);
    }
  };

  // 外部调用，设置多个表单控件的值，以及 error，touch 信息。
  public setFields = (
    obj: {
      [field in FieldKey]?: {
        value?: FieldValue;
        error?: FieldError<FieldValue>;
        touched?: boolean;
        warning?: React.ReactNode;
      };
    },
  ) => {
    const fields = Object.keys(obj) as FieldKey[];
    const changeValues = {} as any;
    fields.forEach((field) => {
      const item = obj[field];
      const prev = cloneDeep(this.store);
      if (item) {
        const info: StoreChangeInfo<FieldValue>['data'] = {};
        if ('error' in item) {
          info.errors = item.error;
        }
        if ('warning' in item) {
          info.warnings = item.warning;
        }
        if ('touched' in item) {
          info.touched = item.touched;
        }
        if ('value' in item) {
          set(this.store, field, item.value);
          changeValues[field] = item.value;
        }

        this.notify('setFieldValue', {
          data: info,
          prev,
          field,
          changeValues: { [field]: item.value },
        });
      }
    });
    this.triggerValuesChange(changeValues);
  };

  public getFieldValue = (field: FieldKey): FieldValue => {
    return cloneDeep(get(this.store, field));
  };

  // 获取单个字段的错误信息。
  public getFieldError = (field: FieldKey): FieldError<FieldValue> | null => {
    const item = this.getRegisteredField(field);
    return item ? item.getErrors() : null;
  };

  // 获取传入字段/全部的错误信息
  public getFieldsError = (fields?: FieldKey[]) => {
    const errors = {} as { [key in FieldKey]?: FieldError<FieldValue> };
    if (isArray(fields)) {
      fields.forEach((field) => {
        const error = this.getFieldError(field);
        if (error) {
          errors[field] = error;
        }
      });
    } else {
      this.getRegisteredFields(true, { containFormList: true }).forEach(
        (item) => {
          if (item.getErrors()) {
            errors[item.props.field] = item.getErrors();
          }
        },
      );
    }
    return errors;
  };

  public getFields = (): Partial<FormData> => {
    return cloneDeep(this.store);
  };

  public getFieldsValue = (fields?: FieldKey[]): Partial<FormData> => {
    const values = {};

    if (isArray(fields)) {
      fields.forEach((key) => {
        set(values, key, this.getFieldValue(key));
      });
      return values;
    }
    this.getRegisteredFields(true).forEach(({ props: { field } }) => {
      const value = get(this.store, field);
      set(values, field, value);
    });
    return values;
  };

  public resetFields = (fieldKeys?: FieldKey | FieldKey[]) => {
    const prev = cloneDeep(this.store);
    const fields =
      isExist(fieldKeys) && !isArray(fieldKeys)
        ? [fieldKeys as FieldKey]
        : fieldKeys;

    if (fields && isArray(fields)) {
      const changeValues = {} as any;
      fields.forEach((field) => {
        set(this.store, field, get(this.initialValues, field));
        changeValues[field] = get(this.store, field);
      });

      this.triggerValuesChange(changeValues);

      this.notify('reset', { prev, field: fields });
      this._popTouchField(fields);
    } else {
      // ✅ 以下是重点修复区域：不再使用 this.store = newValues 暴力替换
      const changeValues = {} as any;

      // 收集当前 store 中和 initialValues 中所有的顶层字段名
      const allRootKeys = Array.from(
        new Set([
          ...Object.keys(this.store),
          ...Object.keys(this.initialValues),
        ]),
      );

      // 安全地遍历并重置每一个字段，不存在的会自然被重置为 undefined
      allRootKeys.forEach((field) => {
        const initialValue = get(this.initialValues, field);
        set(this.store, field, initialValue);
        changeValues[field] = initialValue;
      });

      this.triggerValuesChange(changeValues);
      this._popTouchField();

      this.notify('reset', {
        prev,
        field: Object.keys(changeValues) as FieldKey[], // 精准通知
      });
    }
  };

  // 这坨代码好烂啊。。有时间一定重构 。。 一定。。 一定！！！
  // 我已经帮字节团队重构了
  /**
   * 对外暴露的校验接口，需兼容历史调用方式。
   *
   * 支持以下任意组合：
   * 1. 仅字段：validate(['name', 'age'])
   * 2. 仅配置：validate({ validateOnly: true })
   * 3. 仅回调：validate((errors, values) => {...})
   * 4. 字段 + 回调：validate(['name'], (errors, values) => {...})
   *
   * 内部通过“猜参数”完成解析：
   * - 字段：找字段 (controlItems)：判断第一个参数是不是数组。如果是，就去所有注册的表单控件 (allItems) 里过滤出匹配的控件；如果不是，就默认校验整个表单的所有控件。
   * - 配置：找配置 (options)：判断第一个或第二个参数是不是对象（isObject）。谁是对象，就把谁当作校验配置（比如 validateOnly）。
   * - 回调：找回调 (callback)：在一堆参数里挨个找，谁是函数（isFunction），就把谁当成结束后的回调函数。如果都没传，就给一个默认的空函数 () => {}。
   */
  public validate: FormValidateFn<FormData, FieldValue, FieldKey> = (
    fieldsOrCallbackOrConfig?:
      | FieldKey[]
      | ((
          errors?: ValidateFieldsErrors<FieldValue, FieldKey> | null,
          values?: FormData,
        ) => void)
      | ValidateOptions,
    cbOrConfig?:
      | ValidateOptions
      | ((
          errors?: ValidateFieldsErrors<FieldValue, FieldKey> | null,
          values?: FormData,
        ) => void),
    cb?: (
      errors?: ValidateFieldsErrors<FieldValue, FieldKey> | null,
      values?: FormData,
    ) => void,
  ): Promise<FormData> | undefined => {
    const allItems = this.getRegisteredFields(true, {
      containFormList: true,
    });
    const controlItems =
      isArray(fieldsOrCallbackOrConfig) && fieldsOrCallbackOrConfig.length
        ? allItems.filter(
            (x) => fieldsOrCallbackOrConfig.indexOf(x.props.field) > -1,
          )
        : allItems;

    const options = isObject(fieldsOrCallbackOrConfig)
      ? (fieldsOrCallbackOrConfig as ValidateOptions)
      : isObject(cbOrConfig)
        ? (cbOrConfig as ValidateOptions)
        : {};

    // 1. 去掉默认的 || (() => {})，真实感知外部是否传入了 callback
    const callback = isFunction(fieldsOrCallbackOrConfig)
      ? fieldsOrCallbackOrConfig
      : isFunction(cbOrConfig)
        ? cbOrConfig
        : cb;

    // 2. 将你原来的核心校验逻辑包在一个函数里
    const executeValidation = (
      resolve?: (val: any) => void,
      reject?: (err: any) => void,
    ) => {
      const promises = controlItems.map((x) =>
        options?.validateOnly ? x.validateFieldOnly() : x.validateField(),
      );

      const onValidateFail = (errors) => {
        if (!options?.validateOnly) {
          const { onValidateFail } = this.callbacks;
          onValidateFail?.(errors, options);
        }
      };

      Promise.all(promises).then((result) => {
        let errors = {} as ValidateFieldsErrors<FieldValue, FieldKey>;
        const values = {} as Partial<FormData>;

        result.forEach((x) => {
          if (x.error) {
            errors = { ...errors, ...x.error };
          }
          const item = this.getRegisteredField(x.field);
          if (!item?.props?.isFormList) {
            set(values, x.field, x.value);
          }
        });

        const hasErrors = Object.keys(errors).length > 0;

        if (hasErrors) {
          onValidateFail(errors);

          if (callback) {
            // Callback 模式：触发回调，不抛异常
            callback(errors, cloneDeep(values));
          } else {
            // Promise 模式：复刻原 promisify 的行为，抛出 ValidateError
            reject?.(new ValidateError(errors));
          }
        } else {
          if (callback) {
            callback(null, cloneDeep(values));
          } else {
            resolve?.(cloneDeep(values) as FormData);
          }
        }
      });
    };

    // 3. 根据 callback 存在与否进行分流
    if (callback) {
      // 传入了 callback，只走回调执行逻辑，不返回 Promise
      executeValidation();
    } else {
      // 未传 callback，返回 Promise 以供 await 使用
      return new Promise((resolve, reject) => {
        executeValidation(resolve, reject);
      });
    }
  };

  private toggleSubmitStatus = (
    submitStatus: (typeof SUBMIT_STATUS)[keyof typeof SUBMIT_STATUS],
  ) => {
    this.submitStatus = submitStatus;
    this.innerCollectFormState();

    this.notifyFormWatcher();
  };

  public submit = () => {
    this.toggleSubmitStatus(SUBMIT_STATUS.SUBMITTING);

    this.validate((errors, values) => {
      let result: void | Promise<any>;
      const { onSubmit, onSubmitFailed } = this.callbacks;
      if (!errors && onSubmit) {
        result = onSubmit(values);
      }
      if (errors && onSubmitFailed) {
        result = onSubmitFailed(errors);
      }

      if (result instanceof Promise) {
        // resolve 或者 reject， 都需要更新 submitting 的提交状态
        result
          .then((data) => {
            this.toggleSubmitStatus(SUBMIT_STATUS.SUCCESS);
            return data;
          })
          .catch((error) => {
            // 保持以前的逻辑
            this.toggleSubmitStatus(SUBMIT_STATUS.ERROR);
            return Promise.reject(error);
          });
      } else {
        this.toggleSubmitStatus(
          errors ? SUBMIT_STATUS.ERROR : SUBMIT_STATUS.SUCCESS,
        );
      }
    });
  };

  public getFieldsState = (
    fields?: FieldKey[],
  ): { [key in FieldKey]?: FieldState<FieldValue> } => {
    const result = {} as { [key in FieldKey]?: FieldState<FieldValue> };

    const getItemState = (item) => {
      if (!item) {
        return null;
      }
      const error = item.getErrors();
      return {
        errors: error ? [error] : [],
        warnings: item.getWarnings(),
        validateStatus: item.getValidateStatus(),
        isSubmitting: this.submitStatus === SUBMIT_STATUS.SUBMITTING,
        isTouched: item.isTouched(),
        value: this.getFieldValue(item.props.field),
      };
    };

    if (isArray(fields)) {
      fields.forEach((key) => {
        result[key] = getItemState(this.getRegisteredField(key));
      });
      return result;
    }
    this.getRegisteredFields(true).forEach((item) => {
      result[item.props.field] = getItemState(item);
    });
    return result;
  };

  public clearFields = (fieldKeys?: FieldKey | FieldKey[]) => {
    const prev = cloneDeep(this.store);
    const fields =
      isExist(fieldKeys) && !isArray(fieldKeys)
        ? [fieldKeys as FieldKey]
        : (fieldKeys as FieldKey[]); // 确保类型正确

    if (fields && isArray(fields)) {
      const changeValues = {} as any;

      const registeredKeys = this.getRegisteredFields(true).map(
        (item) => item.props.field,
      );

      const validFields = fields.filter((f) => registeredKeys.includes(f));

      if (validFields.length === 0) return;

      validFields.forEach((field) => {
        set(this.store, field, undefined);
        changeValues[field] = undefined;
      });

      this.triggerValuesChange(changeValues);

      this.notify('setFieldValue', {
        prev,
        field: validFields, // ✅ 修复：这里必须严格使用 validFields
        data: {
          errors: null,
          warnings: null,
        },
      });
    } else {
      const changeValues = {} as any;

      // ✅ 修复：直接删除了这行极其危险的 this.store = {};

      this.getRegisteredFields(true).forEach((item) => {
        const key = item.props.field;
        set(this.store, key, undefined); // ✅ 安全地逐个置空
        changeValues[key] = undefined;
      });

      if (Object.keys(changeValues).length === 0) return; // 防御空渲染

      this.triggerValuesChange(changeValues);

      this.notify('setFieldValue', {
        prev,
        field: Object.keys(changeValues) as FieldKey[],
        data: {
          errors: null,
          warnings: null,
        },
      });
    }
  };
}

export default Store;
