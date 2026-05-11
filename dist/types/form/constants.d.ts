import { KeyType, ValidateFieldsErrors } from './interface-inner';
export declare const SUBMIT_STATUS: {
    readonly INIT: "init";
    readonly ERROR: "error";
    readonly SUCCESS: "success";
    readonly SUBMITTING: "submitting";
};
export declare class ValidateError<FieldValue = any, FieldKey extends KeyType = keyof FormData & KeyType> extends Error {
    errors?: ValidateFieldsErrors<FieldValue, FieldKey>;
    constructor(errors?: ValidateFieldsErrors<FieldValue, FieldKey>);
}
