import type { JSX, ReactNode } from 'react';
import type {
  FormInstance,
  FormItemProps,
  FormProps,
  RulesProps,
  ValidateOptions,
} from './interface';
import Store from './store';

export interface FormControlProps<
  FormData = any,
  FieldValue = FormData[keyof FormData],
  FieldKey extends KeyType = keyof FormData & KeyType,
> {
  /** 受控组件的唯一标示。 */
  field?: FieldKey;
  _key?: FieldKey;
  initialValue?: FieldValue;
  dependencies?: FormItemProps['dependencies'];
  getValueFromEvent?: FormItemProps['getValueFromEvent'];
  rules?: RulesProps<FieldValue>[];
  /** 接管子节点，搜集子节点的时机 */
  trigger?: string;
  /** 子节点被接管的值的属性名，默认是`value`,比如`<Checkbox>`为`checked` */
  triggerPropName?: string;
  /** 触发验证的时机 */
  validateTrigger?: string | string[];
  /** 转换默认的 `value` 给控件。 */
  normalize?: (
    value: FieldValue | undefined,
    prevValue: FieldValue | undefined,
    allValues: Partial<FormData>,
  ) => any;
  formatter?: FormItemProps['formatter'];
  onValuesChange?: (
    value: Partial<FormData>,
    values: Partial<FormData>,
  ) => void;
  noStyle?: boolean;
  shouldUpdate?: FormItemProps['shouldUpdate'];
  disabled?: boolean;
  validateStatus?: 'success' | 'warning' | 'error' | 'validating';
  help?: ReactNode;
  isFormList?: boolean;
  hasFeedback?: boolean;
  children?: ReactNode;
}

export type ValidateFieldsErrors<
  FieldValue = any,
  FieldKey extends KeyType = string,
> = Record<FieldKey, FieldValue> | undefined | null;

/**
 * @title FieldError
 */
export type FieldError<FieldValue = any> = {
  value?: FieldValue;
  message?: ReactNode;
  type?: string;
  requiredError?: boolean;
};

/**
 * @title ComponentType
 */
export type ComponentType =
  | keyof JSX.IntrinsicElements
  | React.ComponentType<any>;

/**
 * @title KeyType
 */
export type KeyType = string | number;

/**
 * @title Form ChildrenFn
 */
export type FormItemChildrenFn<
  FormData = any,
  FieldValue = FormData[keyof FormData],
  FieldKey extends KeyType = keyof FormData & KeyType,
> = (
  formData: any,
  form: FormInstance<FormData, FieldValue, FieldKey>,
  extra?: {
    value: FieldValue;
    onChange: (
      value: FieldValue,
      options?: { isFormList?: boolean; ignore?: boolean },
    ) => void;
  },
) => React.ReactNode;

/**
 * @title Form.Context return type
 * @description Form.Context return type
 */
export type FormContextProps<
  FormData = any,
  FieldValue = FormData[keyof FormData],
  FieldKey extends KeyType = keyof FormData & KeyType,
> = Pick<FormProps<FormData, FieldValue, FieldKey>, 'validateTrigger'> & {
  disabled?: boolean;
  validateMessages?: FormProps['validateMessages'];
  getFormElementId?: (field: FieldKey) => string;
  store?: FormInstance<FormData, FieldValue, FieldKey>;
};

export type FormItemContextProps<
  FormData = any,
  FieldValue = FormData[keyof FormData],
  FieldKey extends KeyType = keyof FormData & KeyType,
> = FormContextProps<FormData, FieldValue, FieldKey> & {
  validateMessages?: FormProps['validateMessages'];
  updateFormItem?: (
    field: string,
    params: {
      errors?: FieldError<FieldValue>;
      warnings?: ReactNode[];
      validateStatus?: 'success' | 'warning' | 'error' | 'validating';
    },
  ) => void;
};

/**
 * @title Inner Methods Return Type
 */
export type InnerMethodsReturnType<
  FormData = any,
  FieldValue = FormData[keyof FormData],
  FieldKey extends KeyType = keyof FormData & KeyType,
> = Pick<
  Store<FormData, FieldValue, FieldKey>,
  | 'registerField'
  | 'registerStateWatcher'
  | 'registerFormWatcher'
  | 'registerWatcher'
  | 'innerSetInitialValues'
  | 'innerSetInitialValue'
  | 'innerSetCallbacks'
  | 'innerSetFieldValue'
  | 'innerGetStore'
  | 'innerGetStoreStatus'
  | 'innerCollectFormState'
  | 'innerGetFieldValue'
>;

export interface FormValidateFn<
  FormData = any,
  FieldValue = FormData[keyof FormData],
  FieldKey extends KeyType = keyof FormData & KeyType,
> {
  /**
   * 验证所有表单的值，并且返回报错和表单数据
   */
  (): Promise<FormData>;

  /**
   * 验证所有表单的值，并且返回报错和表单数据
   * @param fields 需要校验的表单字段
   */
  (fields: FieldKey[]): Promise<Partial<FormData>>;

  /**
   * 校验配置
   * @param options
   */
  (options: ValidateOptions): Promise<Partial<FormData>>;

  /**
   * 验证所有表单的值，并且返回报错和表单数据
   * @param callback 校验完成后的回调函数
   */
  (
    callback: (
      errors?: ValidateFieldsErrors<FieldValue, FieldKey>,
      values?: FormData,
    ) => void,
  ): void;

  /**
   * @param fields 需要校验的表单字段
   * @param callback 校验完成后的回调函数
   */
  (
    fields: FieldKey[],
    callback: (
      errors?: ValidateFieldsErrors<FieldValue, FieldKey>,
      values?: Partial<FormData>,
    ) => void,
  ): void;

  (fields: FieldKey[], options: ValidateOptions): Promise<Partial<FormData>>;

  (
    options: ValidateOptions,
    callback: (
      errors?: ValidateFieldsErrors<FieldValue, FieldKey>,
      values?: Partial<FormData>,
    ) => void,
  ): void;

  (
    fields: FieldKey[],
    options: ValidateOptions,
    callback: (
      errors?: ValidateFieldsErrors<FieldValue, FieldKey>,
      values?: Partial<FormData>,
    ) => void,
  ): void;
}
