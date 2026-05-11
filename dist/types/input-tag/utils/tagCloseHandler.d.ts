import { default as React } from 'react';
import { InputTagRootProps, ObjectValueType } from '../interface';
interface TagCloseHandlerProps {
    item: ObjectValueType;
    index: number;
    event: any;
    onRemove: InputTagRootProps['onRemove'];
    value: ObjectValueType[];
    disabled: InputTagRootProps['disabled'];
    readOnly: InputTagRootProps['readOnly'];
    setValue: React.Dispatch<React.SetStateAction<ObjectValueType[]>>;
    onChange: InputTagRootProps['onChange'];
    labelInValue: InputTagRootProps['labelInValue'];
}
export declare function tagCloseHandler({ item, index, event, onRemove, value, disabled, readOnly, setValue, onChange, labelInValue, }: TagCloseHandlerProps): void;
export {};
