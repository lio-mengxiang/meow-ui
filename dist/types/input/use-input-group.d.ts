import { default as React } from 'react';
import { InputProps, RefInputType } from './interface';
export declare function useInputGroup(props: InputProps): {
    status: "error" | "warning";
    setFocus: React.Dispatch<React.SetStateAction<boolean>>;
    isFocused: boolean;
    inputRef: React.RefObject<RefInputType>;
    inputWrapperRef: React.RefObject<HTMLDivElement>;
    hasLengthError: boolean;
    value: string;
    setValue: React.Dispatch<React.SetStateAction<string>>;
    onMouseDown: (e: React.MouseEvent) => void;
    onClick: (e: React.MouseEvent) => void;
    onChange: (value: any, e: any) => void;
};
