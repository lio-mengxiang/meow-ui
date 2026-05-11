import { default as React } from 'react';
import { InputTagRootProps, ObjectValueType } from '../interface';
interface TryAddInputValueToTagProps {
    validate: InputTagRootProps['validate'];
    inputValue: string;
    value: ObjectValueType[];
    setInputValue: React.Dispatch<React.SetStateAction<string>>;
    disabled: InputTagRootProps['disabled'];
    readOnly: InputTagRootProps['readOnly'];
    setValue: React.Dispatch<React.SetStateAction<ObjectValueType[]>>;
    onChange: InputTagRootProps['onChange'];
    labelInValue: InputTagRootProps['labelInValue'];
}
export declare function tryAddInputValueToTag({ validate, inputValue, value, setInputValue, disabled, readOnly, setValue, onChange, labelInValue, }: TryAddInputValueToTagProps): Promise<void>;
export {};
