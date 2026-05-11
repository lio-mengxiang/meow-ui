/**
 * delete keys from object
 */
export declare function omit<T extends Record<string | number, any>, K extends keyof T>(obj: T, keys: Array<K | string>): Omit<T, K>;
