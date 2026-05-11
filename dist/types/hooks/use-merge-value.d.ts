import { default as React } from 'react';
export declare function useMergeValue<T>(defaultStateValue: T, props?: {
    defaultValue?: T;
    value?: T;
}): [T, React.Dispatch<React.SetStateAction<T>>, T];
