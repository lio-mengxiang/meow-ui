import { FormInstance } from '../interface';
import { FieldError, KeyType } from '../interface-inner';
export declare const useFormErrors: <FormData = any, FieldValue = any, FieldKey extends KeyType = string>(form: FormInstance<FormData, FieldValue, FieldKey>) => Record<FieldKey, FieldError<FieldValue>>;
