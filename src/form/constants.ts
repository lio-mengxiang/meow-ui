import type { KeyType, ValidateFieldsErrors } from './interface-inner';

export const SUBMIT_STATUS = {
  INIT: 'init',
  ERROR: 'error',
  SUCCESS: 'success',
  SUBMITTING: 'submitting',
} as const;

// form validate error
export class ValidateError<
  FieldValue = any,
  FieldKey extends KeyType = keyof FormData & KeyType,
> extends Error {
  errors?: ValidateFieldsErrors<FieldValue, FieldKey> =
    {} as ValidateFieldsErrors<FieldValue, FieldKey>;

  constructor(errors?: ValidateFieldsErrors<FieldValue, FieldKey>) {
    super('Form validation failed');
    this.name = 'ValidateError';
    this.errors = errors;
  }
}
