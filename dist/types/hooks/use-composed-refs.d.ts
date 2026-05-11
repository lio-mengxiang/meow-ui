import { default as React } from 'react';
type PossibleRefs<T> = React.Ref<T> | undefined;
/**
 * A custom hook that composes multiple refs
 * Accepts callback refs and RefObject(s)
 */
export declare function useComposedRefs<T>(...refs: PossibleRefs<T>[]): (node: T) => void;
export {};
