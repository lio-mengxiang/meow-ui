import { RadioGroup } from './group';
import { Radio as InnerRadio } from './radio';
declare const Radio: {
    RadioContext: import('react').Context<import('./context').RadioContextValue>;
    Root: typeof InnerRadio;
    Group: typeof RadioGroup;
};
export { Radio };
