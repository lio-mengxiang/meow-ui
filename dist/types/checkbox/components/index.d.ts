import { Group } from './group';
import { Checkbox as InnerCheckbox } from './checkbox';
import { default as IconCheck } from './icon-check';
declare const Checkbox: {
    CheckboxContext: import('react').Context<import('./context').CheckboxContextValue>;
    Root: typeof InnerCheckbox;
    IconCheck: typeof IconCheck;
    Group: typeof Group;
};
export { Checkbox };
