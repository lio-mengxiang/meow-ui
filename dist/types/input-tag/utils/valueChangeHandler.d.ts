import { default as React } from 'react';
import { ObjectValueType, ValueChangeReason, InputTagRootProps } from '../interface';
interface ValueChangeProps {
    disabled: InputTagRootProps['disabled'];
    readOnly: InputTagRootProps['readOnly'];
    setValue: React.Dispatch<React.SetStateAction<ObjectValueType[]>>;
    value: ObjectValueType[];
    onChange: InputTagRootProps['onChange'];
    labelInValue: InputTagRootProps['labelInValue'];
    reason: ValueChangeReason;
}
export declare function valueChangeHandler({ disabled, readOnly, setValue, value, onChange, labelInValue, reason }: ValueChangeProps): void;
export {};
