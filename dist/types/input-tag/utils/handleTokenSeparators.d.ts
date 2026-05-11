import { default as React } from 'react';
import { InputTagRootProps, ObjectValueType } from '../interface';
interface HandleTokenSeparatorsProps {
    str: string;
    refTSLastSeparateTriggered: React.RefObject<number>;
    tokenSeparators: InputTagRootProps['tokenSeparators'];
    validate: InputTagRootProps['validate'];
    value: ObjectValueType[];
    disabled: InputTagRootProps['disabled'];
    readOnly: InputTagRootProps['readOnly'];
    setValue: React.Dispatch<React.SetStateAction<ObjectValueType[]>>;
    onChange: InputTagRootProps['onChange'];
    labelInValue: InputTagRootProps['labelInValue'];
}
export declare function handleTokenSeparators({ str, refTSLastSeparateTriggered, tokenSeparators, validate, value, disabled, readOnly, setValue, onChange, labelInValue, }: HandleTokenSeparatorsProps): Promise<void>;
export {};
