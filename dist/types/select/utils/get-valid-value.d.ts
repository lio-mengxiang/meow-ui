import { SelectRootProps } from '../interface';
type SelectInnerStateValue = number | string | (number | string)[] | undefined;
export declare function getValidValue(value: SelectRootProps['value'], isMultiple: boolean, labelInValue: boolean): SelectInnerStateValue;
export {};
