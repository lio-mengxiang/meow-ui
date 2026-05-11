type ClassNamesArg = string | string[] | {
    [key: string]: any;
} | undefined | null | boolean;
export declare const cs: (...args: ClassNamesArg[]) => string;
export {};
