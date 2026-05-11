import { OptionData } from './interface';
interface SelectContextValue {
    childrenList: OptionData[];
    selectedValue: any;
    isMultipleMode: boolean;
    handleClearClick: (event: React.MouseEvent) => void;
    handleOptionClick: (value: OptionData['value'], disabled: boolean) => void;
}
export declare const SelectContext: import('react').Context<SelectContextValue>;
export declare const useSelectContext: () => SelectContextValue;
export {};
