import { InputTagRootProps, InputTagProps, ObjectValueType } from '../interface';
export declare function mergedRenderTag({ readOnly, item, disabled, index, renderTag, value, onRemove, setValue, onChange, labelInValue, }: {
    item: ObjectValueType;
    index: number;
    onRemove: InputTagRootProps['onRemove'];
    value: ObjectValueType[];
    disabled: InputTagRootProps['disabled'];
    readOnly: InputTagRootProps['readOnly'];
    setValue: React.Dispatch<React.SetStateAction<ObjectValueType[]>>;
    onChange: InputTagRootProps['onChange'];
    labelInValue: InputTagRootProps['labelInValue'];
    renderTag: InputTagProps['renderTag'];
}): import('react').ReactNode;
