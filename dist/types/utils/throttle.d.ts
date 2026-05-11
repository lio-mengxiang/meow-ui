export type TrailingThrottledFunction<T extends (...args: any[]) => any> = {
    (...args: Parameters<T>): void;
    cancel(): void;
};
export declare function trailingThrottle<T extends (...args: any[]) => any>(func: T, wait: number): TrailingThrottledFunction<T>;
export type LeadingThrottledFunction<T extends (...args: any[]) => any> = {
    (...args: Parameters<T>): void;
};
export declare function leadingThrottle<T extends (...args: any[]) => any>(func: T, wait: number): LeadingThrottledFunction<T>;
