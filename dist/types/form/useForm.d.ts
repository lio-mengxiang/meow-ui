import { FormInstance } from './interface';
import { KeyType } from './interface-inner';
export declare function getFormInstance<FormData = any, FieldValue = FormData[keyof FormData], FieldKey extends KeyType = keyof FormData & KeyType>(): FormInstance<FormData, FieldValue, FieldKey>;
export declare function useForm<FormData = any, FieldValue = FormData[keyof FormData], FieldKey extends KeyType = keyof FormData & KeyType>(form?: FormInstance<FormData, FieldValue, FieldKey>): [FormInstance<FormData, FieldValue, FieldKey>];
