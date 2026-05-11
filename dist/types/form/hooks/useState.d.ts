import { FieldState, FormInstance } from '../interface';
import { KeyType } from '../interface-inner';
export declare const useFormState: <FormData = any, FieldValue = FormData[keyof FormData], FieldKey extends KeyType = keyof FormData & KeyType>(field: FieldKey, form?: FormInstance) => FieldState<FieldValue> | undefined;
