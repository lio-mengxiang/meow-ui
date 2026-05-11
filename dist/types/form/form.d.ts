import { default as React, PropsWithChildren } from 'react';
import { FormInstance, FormProps } from './interface';
import { KeyType } from './interface-inner';
export declare const Form: <FormData = any, FieldValue = FormData[keyof FormData], FieldKey extends KeyType = keyof FormData & KeyType>(props: PropsWithChildren<FormProps<FormData, FieldValue, FieldKey>> & {
    ref?: React.Ref<FormInstance<FormData, FieldValue, FieldKey>>;
}) => import("react/jsx-runtime").JSX.Element;
