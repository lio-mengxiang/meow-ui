import { ReactNode, Context } from 'react';
import { FormInstance, FormItemProps } from './interface';
import { FieldError, FormContextProps, FormItemContextProps, KeyType } from './interface-inner';
export type FormContextType<FormData = any, FieldValue = FormData[keyof FormData], FieldKey extends KeyType = keyof FormData & KeyType> = Context<FormContextProps<FormData, FieldValue, FieldKey>>;
export declare const FormContext: Context<FormContextProps>;
export type FormItemContextType<FormData = any, FieldValue = FormData[keyof FormData], FieldKey extends KeyType = keyof FormData & KeyType> = Context<FormItemContextProps<FormData, FieldValue, FieldKey>>;
export declare const FormItemContext: Context<FormItemContextProps>;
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
export declare const FormFieldContext: Context<FormFieldContextValue<any>>;
export declare const FormProviderContext: Context<{
    register?: (name: string, form: FormInstance) => void;
    onFormValuesChange?: (id: string | undefined, changedValues: any) => void;
    onFormSubmit?: (id: string | undefined, values: any) => void;
}>;
export declare const FormListContext: Context<{
    getItemKey?: (key: any) => string;
}>;
