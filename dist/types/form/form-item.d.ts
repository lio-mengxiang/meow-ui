import { default as React } from 'react';
import { FormItemProps } from './interface';
import { KeyType } from './interface-inner';
export declare const VALIDATE_STATUS: {
    readonly error: "error";
    readonly success: "success";
    readonly warning: "warning";
    readonly validating: "validating";
};
export declare const FormItem: <FormData = any, FieldValue = FormData[keyof FormData], FieldKey extends KeyType = keyof FormData & KeyType>(props?: FormItemProps<FormData, FieldValue, FieldKey> & {
    ref?: React.Ref<any>;
}) => import("react/jsx-runtime").JSX.Element;
