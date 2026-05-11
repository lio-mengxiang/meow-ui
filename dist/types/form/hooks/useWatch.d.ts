import { FormInstance } from '../interface';
import { KeyType } from '../interface-inner';
export declare const useWatch: <FormData = any, FieldValue = FormData[keyof FormData], FieldKey extends KeyType = keyof FormData & KeyType, Field extends FieldKey | FieldKey[] = FieldKey | FieldKey[]>(field: Field, form?: FormInstance<FormData, FieldValue, FieldKey>) => Field extends Array<any> ? Partial<FormData> : FormData[Extract<Field, keyof FormData>];
