declare function useRafState<S>(initialState?: S | (() => S)): readonly [S, (value: S | ((prevState: S) => S)) => void];
export { useRafState };
