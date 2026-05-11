import { InputProps } from './interface';
export interface InputGroupContextProps {
    readOnly: InputProps['readOnly'];
    disabled: InputProps['disabled'];
    allowClear: InputProps['allowClear'];
    value: InputProps['value'];
    autoFitWidth: InputProps['autoFitWidth'];
}
export declare const InputGroupContext: import('react').Context<InputGroupContextProps>;
export declare const useInputGroupContext: () => InputGroupContextProps;
