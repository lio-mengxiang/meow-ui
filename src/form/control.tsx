'use client';

import { get, set } from 'es-toolkit/compat';
import { isEqual } from 'es-toolkit/predicate';
import React, {
  Component,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from 'react';
import {
  cs as classNames,
  isArray,
  isBoolean,
  isFunction,
  isNullOrUndefined,
} from '../utils';
import { warn } from '../utils/warning';
import { FormItemContext } from './context';
import type { FormItemProps } from './interface';
import type {
  FieldError,
  FormControlProps,
  FormItemContextProps,
  KeyType,
} from './interface-inner';
import type { NotifyType, StoreChangeInfo } from './store';
import {
  ID_SUFFIX,
  isFieldMatch,
  isSyntheticEvent,
  schemaValidate,
} from './utils';

export default class Control<
  FormData = any,
  FieldValue = FormData[keyof FormData],
  FieldKey extends KeyType = keyof FormData & KeyType,
> extends Component<FormControlProps<FormData, FieldValue, FieldKey>> {
  static defaultProps = {
    trigger: 'onChange',
    triggerPropName: 'value',
  };

  static contextType = FormItemContext;

  declare context: FormItemContextProps<FormData, FieldValue, FieldKey>;

  // 校验信息
  private errors: FieldError<FieldValue> = null;

  // 校验 warning 信息
  private warnings: React.ReactNode[] = null;

  // undefined => validating => success / error => (validating or undefined)
  private validateStatus: FormItemProps['validateStatus'];

  // 是否被用户操作过
  private touched: boolean;

  private isDestroyed = false;

  // 保存 props.children 或函数类型 props.children() 的返回值
  private childrenElement: React.ReactNode = null;

  private removeRegisterField: () => void;

  constructor(
    props: FormControlProps<FormData, FieldValue, FieldKey>,
    context: FormItemContextProps<FormData, FieldValue, FieldKey>,
  ) {
    super(props);
    if ('initialValue' in props && this.hasFieldProps()) {
      const innerMethods = context.store.getInnerMethods(true);
      innerMethods.innerSetInitialValue(props.field, props.initialValue);
    }
  }

  componentDidMount() {
    const { store } = this.context;
    if (store) {
      const innerMethods = store.getInnerMethods(true);
      this.removeRegisterField = innerMethods.registerField(this);
    }
    this.isDestroyed = false;
  }

  componentDidUpdate(prevProps) {
    // key 未改变，但 field 改变了，则需要把绑定在之前 prevProps.field 上的错误状态调整到 props.field
    // 一般会把 field 直接作为 control 的 key，他们会同步变动，不会触发此逻辑
    // 在 FormList 下，`FormItem` 顺序会被改变，为了保证校验状态被保留，key 不会改变但 field 和字段顺序有关
    if (
      prevProps.field !== this.props.field &&
      this.props._key &&
      prevProps._key === this.props._key
    ) {
      this.updateFormItem();
      this.clearFormItemError(prevProps.field);
    }
  }

  componentWillUnmount() {
    // 1. 先安全地清理外部状态（此时即使内部有 isDestroyed 拦截也不会影响向外发通知）
    this.clearFormItemError();

    this.removeRegisterField?.();
    this.removeRegisterField = null;

    // 2. 最后再打上死亡标记，彻底封死后续所有的异步回调 (比如 validateField 里的 Promise)
    this.isDestroyed = true;
  }

  // 触发 store 进行状态收集
  private triggerStateCollect = () => {
    const { innerCollectFormState } = this.context.store.getInnerMethods(true);
    innerCollectFormState();
  };

  // 切换校验状态
  private toggleValidateStatus = (
    status: FormItemProps['validateStatus'] | undefined,
  ) => {
    this.validateStatus = status;
    this.triggerStateCollect();
  };

  // 切换 touch 状态
  private toggleTouched = (touched?: boolean) => {
    this.touched = isBoolean(touched) ? touched : !this.touched;
    this.triggerStateCollect();
  };

  private setWarnings = (warnings: React.ReactNode[]) => {
    this.warnings = warnings;
    this.triggerStateCollect();
  };

  private setErrors = (errors: FieldError<FieldValue> | null) => {
    this.errors = errors;
    this.triggerStateCollect();
  };

  public getErrors = (): FieldError<FieldValue> | null => {
    return this.errors;
  };

  public getWarnings = (): ReactNode[] => {
    return this.warnings || [];
  };

  public isTouched = (): boolean => {
    return this.touched;
  };

  public getValidateStatus = (): FormItemProps['validateStatus'] => {
    if (this.props.validateStatus) {
      return this.props.validateStatus;
    }
    return this.validateStatus;
  };

  public hasFieldProps = (): boolean => {
    return !!this.props.field;
  };

  private clearFormItemError = (field = this.props.field) => {
    // 销毁组件自身的 errors 状态
    this.errors = null;
    this.warnings = null;

    const { updateFormItem } = this.context;

    // ✅ 直接调用，不需要 (!this.isDestroyed) 拦截！
    // 允许子组件在卸载时安全地通知父组件清空对应的错误 UI
    updateFormItem?.(field as string, { errors: null, warnings: null });
  };

  private updateFormItem = () => {
    if (this.isDestroyed) return;
    this.forceUpdate();
    // const { updateFormItem } = this.context;
    // updateFormItem?.(this.props.field as string, {
    //   errors: this.errors,
    //   warnings: this.warnings,
    //   validateStatus: this.getValidateStatus(), // 新增
    // });
  };

  private getFieldValue = () => {
    const field = this.props.field;
    const store = this.context.store;
    return field
      ? store.getInnerMethods(true).innerGetFieldValue(field)
      : undefined;
  };

  public onStoreChange = (
    type: NotifyType,
    info: StoreChangeInfo<FieldKey> & { current: any },
  ) => {
    const fields = isArray(info.field) ? info.field : [info.field];
    const { field, shouldUpdate, dependencies } = this.props;

    // isInner: the value is changed by innerSetValue
    const shouldUpdateItem = (extra?: {
      isInner?: boolean;
      isFormList?: boolean;
    }) => {
      if (dependencies && shouldUpdate) {
        warn(true, '`shouldUpdate` of the `Form.Item` will be ignored.');
      }
      if (dependencies) {
        if (
          isArray(dependencies) &&
          dependencies.some((depField) => isFieldMatch(depField, fields))
        ) {
          if (this.isTouched()) {
            this.validateField();
          }
        }
      } else if (shouldUpdate) {
        let shouldRender = false;
        if (isFunction(shouldUpdate)) {
          shouldRender = shouldUpdate(info.prev, info.current, {
            field: info.field,
            ...extra,
          });
        } else {
          shouldRender = !isEqual(info.prev, info.current);
        }
        if (shouldRender) {
          this.updateFormItem();
        }
      }
    };

    switch (type) {
      case 'reset':
        this.toggleTouched(false);
        this.toggleValidateStatus(undefined);

        this.setErrors(null);
        this.setWarnings(null);
        // https://github.com/arco-design/arco-design/issues/1460
        if (dependencies || shouldUpdate) {
          shouldUpdateItem();
        } else {
          // TODO
          // Keep the previous behavior, removed in the next major release
          this.updateFormItem();
        }
        break;
      case 'innerSetValue':
        if (isFieldMatch(field, fields)) {
          this.toggleTouched(true);
          this.updateFormItem();
          return;
        }
        shouldUpdateItem({
          isInner: true,
          isFormList: info.isFormList,
        });
        break;
      case 'setFieldValue':
        if (isFieldMatch(field, fields)) {
          this.toggleTouched(true);
          if (info.data && 'touched' in info.data) {
            this.toggleTouched(info.data.touched);
          }
          if (info.data && 'warnings' in info.data) {
            this.setWarnings(
              isNullOrUndefined(info.data.warnings)
                ? []
                : [].concat(info.data.warnings),
            );
          }
          if (info.data && 'errors' in info.data) {
            this.setErrors(info.data.errors);
          } else if (
            !isEqual(get(info.prev, field), get(info.current, field))
          ) {
            this.setErrors(null);
          }
          this.updateFormItem();
          return;
        }
        shouldUpdateItem();
        break;
      default:
        break;
    }
  };

  innerSetFieldValue = (field: FieldKey, value: FieldValue) => {
    if (!field) return;
    const { store } = this.context;
    const methods = store.getInnerMethods(true);
    methods.innerSetFieldValue(field, value);

    const changedValue = {} as Partial<FormData>;
    set(changedValue, field, value);

    this.props.onValuesChange?.(changedValue, {
      ...store.getFieldsValue(),
    });
  };

  // 仅仅校验下值，不做任何状态变更
  validateFieldOnly = (): Promise<{
    error: FieldError<FieldValue> | null;
    value: FieldValue;
    field: FieldKey;
  }> => {
    const { validateMessages } = this.context;
    const { field, rules } = this.props;
    const value = this.getFieldValue();
    return schemaValidate(field, value, rules, validateMessages).then(
      ({ error, warning }) => {
        return Promise.resolve({ error, value, warning, field });
      },
    );
  };

  /**
   *
   * @param triggerType the value of validateTrigger.
   * @returns
   */
  validateField = (
    triggerType?: string,
  ): Promise<{
    error: FieldError<FieldValue> | null;
    value: FieldValue;
    field: FieldKey;
  }> => {
    const { validateTrigger: ctxValidateTrigger, validateMessages } =
      this.context;
    const { field, rules, validateTrigger } = this.props;
    const value = this.getFieldValue();

    // 进入到校验中的状态
    const gotoValidatingStatus = () => {
      const needUpdateItem = this.errors || this.warnings?.length;
      this.toggleValidateStatus('validating');
      this.setErrors(null);
      this.setWarnings(null);
      needUpdateItem && this.updateFormItem();
    };

    const _rules = !triggerType
      ? rules
      : (rules || []).filter((rule) => {
          const triggers = [].concat(
            rule.validateTrigger || validateTrigger || ctxValidateTrigger,
          );
          return triggers.indexOf(triggerType) > -1;
        });

    if (_rules?.length && field) {
      gotoValidatingStatus();

      return schemaValidate(field, value, _rules, validateMessages).then(
        ({ error, warning }) => {
          // ✅ 终极防御：如果在校验期间组件被卸载了，直接终止执行！
          if (this.isDestroyed) {
            return Promise.resolve({ error: null, value, field });
          }

          this.setErrors(
            error
              ? (error as Record<string, FieldError<FieldValue>>)[
                  field as string
                ]
              : null,
          );
          this.setWarnings(warning || null);
          this.toggleValidateStatus(
            this.errors
              ? 'error'
              : this.warnings?.length
                ? 'warning'
                : 'success',
          );
          this.updateFormItem();
          return Promise.resolve({ error, value, field });
        },
      );
    }

    return Promise.resolve({ error: null, value, field });
  };

  /**
   * 收集rules里的validateTrigger字段
   */
  getValidateTrigger(): string[] {
    const _validateTrigger =
      this.props.validateTrigger || this.context.validateTrigger || 'onChange';
    const rules = this.props.rules || [];

    const result = rules.reduce<string[]>((acc, item) => {
      return acc.concat(item.validateTrigger || _validateTrigger);
    }, []);

    return Array.from(new Set(result));
  }

  // 每次 render 都会作为 onChange 传递给 children，需要保证引用地址不变
  // 所以 handleTrigger 需要声明在类上，并且直接作为 children.props.onChange
  handleTrigger = (_value, ...args) => {
    const children = (this.childrenElement ||
      this.props.children) as React.ReactNode;
    const { store } = this.context;
    const { field, trigger, normalize, getValueFromEvent } = this.props;

    const value = isFunction(getValueFromEvent)
      ? getValueFromEvent(_value, ...args)
      : _value;
    let normalizeValue = value;

    // break if value is instance of SyntheticEvent, 'cos value is missing
    if (isSyntheticEvent(value)) {
      warn(
        true,
        'changed value missed, please check whether extra elements is outta input/select controled by Form.Item',
      );
      value.stopPropagation();
      return;
    }
    if (typeof normalize === 'function') {
      try {
        normalizeValue = normalize(value, store.getFieldValue(field), {
          ...store.getFieldsValue(),
        });
      } catch (error) {
        // 1. 打印明确的错误日志，方便开发者定位问题
        warn(
          true,
          `Error occurred while executing 'normalize' for field '${String(field)}': ${
            error instanceof Error ? error.message : String(error)
          }`,
        );
        // 2. 降级处理：使用未格式化前的值，防止表单卡死
        normalizeValue = value;
      }
    }
    this.toggleTouched(true);
    this.innerSetFieldValue(field, normalizeValue);

    this.validateField(trigger);

    if (isValidElement(children) && children.props?.[trigger as string]) {
      if (!this.props.isFormList) {
        // https://github.com/arco-design/arco-design/issues/1886
        children.props[trigger as string](normalizeValue, ...args);
      }
    }
  };

  renderControl(children: React.ReactNode, id) {
    const {
      field,
      trigger = 'onChange',
      triggerPropName = 'value',
      validateStatus,
      formatter,
    } = this.props;
    const { store, disabled: ctxDisabled } = this.context;
    const disabled =
      'disabled' in this.props ? this.props.disabled : ctxDisabled;
    const child = React.Children.only(children) as ReactElement<
      Record<string, any>
    >;
    const childProps: any = {
      // used by label
      id: classNames(child.props?.id || { [`${id}${ID_SUFFIX}`]: id }),
    };

    this.getValidateTrigger().forEach((vt) => {
      childProps[vt] = (e) => {
        this.validateField(vt);
        child.props?.[vt]?.(e);
      };
    });

    childProps[trigger] = this.handleTrigger;

    if (disabled !== undefined && !('disabled' in child.props)) {
      childProps.disabled = disabled;
    }
    // 保持引用地址不变，fix https://github.com/arco-design/arco-design/issues/1800
    let _value = get(store.getInnerMethods(true).innerGetStore(), field);

    if (isFunction(formatter)) {
      _value = formatter(_value);
    }

    childProps[triggerPropName] = _value;
    if (!validateStatus && this.errors) {
      childProps['data-error'] = true;
    }

    return React.cloneElement(child, childProps);
  }

  getChild = () => {
    const { children } = this.props;
    const { store } = this.context;
    let child = children;
    if (isFunction(children)) {
      child = children(
        store.getFields(),
        {
          ...store,
        },
        this.props.isFormList && {
          value: this.getFieldValue(),
          onChange: this.handleTrigger,
        },
      );
    }
    this.childrenElement = child;
    return child;
  };

  render() {
    const { field, isFormList } = this.props;
    const { getFormElementId } = this.context;
    let child = this.getChild();
    const id = this.hasFieldProps() ? getFormElementId(field) : undefined;
    if (
      this.hasFieldProps() &&
      !isFormList &&
      React.Children.count(child) === 1
    ) {
      child = this.renderControl(child, id);
    }

    return <>{child}</>;
  }
}
