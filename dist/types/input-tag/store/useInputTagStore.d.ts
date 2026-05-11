import { RefInputType } from '../../input/interface';
import { InputTagRootProps, ObjectValueType } from '../interface';
interface useInputTagStoreProps {
    defaultValue: InputTagRootProps['defaultValue'];
    propsValue: InputTagRootProps['value'];
    propsInputValue: InputTagRootProps['inputValue'];
    readOnly: InputTagRootProps['readOnly'];
    disabled: InputTagRootProps['disabled'];
    onRemove: InputTagRootProps['onRemove'];
    onChange: InputTagRootProps['onChange'];
    labelInValue: InputTagRootProps['labelInValue'];
    propsFocused: InputTagRootProps['focused'];
}
export declare function useInputTagStore(props: useInputTagStoreProps): {
    refInput: import('react').RefObject<RefInputType>;
    refWrapper: import('react').RefObject<HTMLDivElement>;
    refTSLastSeparateTriggered: import('react').RefObject<number>;
    focused: boolean;
    setFocused: import('react').Dispatch<import('react').SetStateAction<boolean>>;
    value: ObjectValueType[];
    setValue: import('react').Dispatch<import('react').SetStateAction<ObjectValueType[]>>;
    inputValue: string;
    setInputValue: import('react').Dispatch<import('react').SetStateAction<string>>;
    hotkeyHandler: (event: import('react').KeyboardEvent) => void;
    handleClearClick: (e: any) => void;
};
export {};
