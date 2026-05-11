import { default as React, KeyboardEvent } from 'react';
import { ObjectValueType, InputTagRootProps } from './interface';
import { RefInputType } from '../input/interface';
export interface InputTagInnerContextProps {
    refInput: React.RefObject<RefInputType>;
    refTSLastSeparateTriggered: React.RefObject<number | null>;
    focused: boolean;
    setFocused: (focused: boolean) => void;
    value: ObjectValueType[];
    setValue: (value: ObjectValueType[]) => void;
    inputValue: InputTagRootProps['inputValue'];
    setInputValue: (value: InputTagRootProps['inputValue']) => void;
    hotkeyHandler: (event: KeyboardEvent) => void;
    readOnly: InputTagRootProps['readOnly'];
    disabled: InputTagRootProps['disabled'];
    onRemove: InputTagRootProps['onRemove'];
    labelInValue: InputTagRootProps['labelInValue'];
    maxTagCount: InputTagRootProps['maxTagCount'];
    handleClearClick: (e: React.MouseEvent) => void;
    onChange?: InputTagRootProps['onChange'];
    validate?: InputTagRootProps['validate'];
    tokenSeparators?: InputTagRootProps['tokenSeparators'];
    disableInput?: InputTagRootProps['disableInput'];
}
export declare const InputTagInnerContext: React.Context<InputTagInnerContextProps>;
export declare const useInputInnerTagContext: () => InputTagInnerContextProps;
