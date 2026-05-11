export * from './interface';
declare const Anchor: {
    Root: import('react').ForwardRefExoticComponent<Omit<import('react').PropsWithChildren<import('./interface').AnchorProps>, "ref"> & import('react').RefAttributes<unknown>>;
    Link: import('react').ForwardRefExoticComponent<import('./interface').AnchorLinkProps & import('react').RefAttributes<HTMLDivElement>>;
    Context: import('react').Context<import('./context').AnchorContextProps>;
};
export { Anchor };
