import { ObjectValueType } from '../interface';
export declare function formatValue(value: (ObjectValueType | string)[]): ({
    label: any;
    value: any;
    closable: boolean;
    disabled?: boolean;
} | {
    label: string;
    value: string;
})[];
