import { InputTagInput, InputTagRoot, InputTag as InputTagComponent, InputTagClear } from './components';
export * from './interface';
declare const InputTag: {
    Root: typeof InputTagRoot;
    Input: typeof InputTagInput;
    Tag: typeof InputTagComponent;
    Clear: typeof InputTagClear;
    Context: import('react').Context<import('./inner-context').InputTagInnerContextProps>;
};
export { InputTag };
