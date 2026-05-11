import { Content } from './content';
declare const Popover: {
    Root: import('react').ForwardRefExoticComponent<import('./interface').PopoverProps & {
        children?: import('react').ReactNode | undefined;
    } & import('react').RefAttributes<unknown>>;
    Trigger: (props: import('react').PropsWithChildren<any>) => import("react/jsx-runtime").JSX.Element;
    Content: typeof Content;
    PopoverContext: import('react').Context<Partial<import('./interface-context').PopupContextProps>>;
};
export { Popover };
export * from './interface';
