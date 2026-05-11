import { SelectViewCommonProps } from './interface';
export type SelectViewHandle = {
    dom: HTMLDivElement;
    getRootDOMNode: () => HTMLDivElement;
    focus: () => void;
    blur: () => void;
};
export declare const SearchStatusEnum: {
    SEARCHING: number;
    NONE: number;
};
export declare const SelectInputRoot: import('react').ForwardRefExoticComponent<SelectViewCommonProps & import('react').RefAttributes<unknown>>;
