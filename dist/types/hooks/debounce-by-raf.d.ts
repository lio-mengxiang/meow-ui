export declare function debounceByRaf(cb: (...args: any[]) => void): {
    (...args: any[]): void;
    cancel(): void;
};
