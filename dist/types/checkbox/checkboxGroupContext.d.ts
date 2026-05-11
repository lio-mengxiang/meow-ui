export interface CheckboxGroupContextProps {
    disabled?: boolean;
    readonly?: boolean;
    isCheckboxGroup: boolean;
    onGroupChange: (_optionValue: any, _checked: boolean, e: Event) => void;
    checkboxGroupValue: (string | number)[];
    registerValue: (value: string | number) => void;
    unRegisterValue: (value: string | number) => void;
}
export declare const CheckboxGroupContext: import('react').Context<CheckboxGroupContextProps>;
