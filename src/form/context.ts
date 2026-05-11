'use client';
import type { ReactNode } from 'react';
import { type Context, createContext } from 'react';
import { NOOP } from '../utils';
import type { FormInstance, FormItemProps } from './interface';
import type {
  FieldError,
  FormContextProps,
  FormItemContextProps,
  KeyType,
} from './interface-inner';

// ────────────────────────────────────────────────────────────
// FormContext
// ────────────────────────────────────────────────────────────
export type FormContextType<
  FormData = any,
  FieldValue = FormData[keyof FormData],
  FieldKey extends KeyType = keyof FormData & KeyType,
> = Context<FormContextProps<FormData, FieldValue, FieldKey>>;

export const FormContext = createContext<FormContextProps>({
  // the original value is 'arco-'
  getFormElementId: () => 'mx-',
  store: {
    clearFields: NOOP,
    getFieldsValue: NOOP,
    getFieldValue: NOOP,
    getFieldError: NOOP,
    getFieldsError: NOOP,
    getTouchedFields: NOOP,
    getFields: NOOP,
    setFieldValue: NOOP,
    setFieldsValue: NOOP,
    setFields: NOOP,
    resetFields: NOOP,
    submit: NOOP,
    validate: NOOP,
    getFieldsState: NOOP,
    scrollToField: NOOP,
    getInnerMethods: () => ({
      registerField: NOOP,
      innerGetStore: NOOP,
      registerStateWatcher: NOOP,
      registerWatcher: NOOP,
      innerGetStoreStatus: NOOP,
    }),
  } as any,
});

// ────────────────────────────────────────────────────────────
// FormItemContext
// ────────────────────────────────────────────────────────────
export type FormItemContextType<
  FormData = any,
  FieldValue = FormData[keyof FormData],
  FieldKey extends KeyType = keyof FormData & KeyType,
> = Context<FormItemContextProps<FormData, FieldValue, FieldKey>>;

export const FormItemContext = createContext<FormItemContextProps>({});

// ────────────────────────────────────────────────────────────
// FormFieldContext — 每个字段的校验状态，供 FormTips / FormStatus 消费
// ────────────────────────────────────────────────────────────
export interface FormFieldContextValue<FieldValue = any> {
  /** 当前绑定的字段名 */
  field?: string;
  /** 校验错误列表 */
  errors: FieldError<FieldValue>[];
  /** warning 列表 */
  warnings: ReactNode[];
  /** 当前校验状态（字段上报 or props 显式传入） */
  validateStatus?: FormItemProps['validateStatus'];
  /** 外部 help 文字 */
  help?: ReactNode;
  /** 是否显示 feedback icon */
  hasFeedback?: boolean;
  /** 样式前缀 */
  prefixCls?: string;
}

export const FormFieldContext = createContext<FormFieldContextValue>({
  errors: [],
  warnings: [],
});

// ────────────────────────────────────────────────────────────
// FormProviderContext
// ────────────────────────────────────────────────────────────
export const FormProviderContext = createContext<{
  register?: (name: string, form: FormInstance) => void;
  onFormValuesChange?: (id: string | undefined, changedValues) => void;
  onFormSubmit?: (id: string | undefined, values) => void;
}>({});

// ────────────────────────────────────────────────────────────
// FormListContext
// ────────────────────────────────────────────────────────────
export const FormListContext = createContext<{
  getItemKey?: (key) => string;
}>({});
