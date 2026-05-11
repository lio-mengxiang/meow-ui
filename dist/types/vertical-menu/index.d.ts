declare const VerticalMenu: {
    Root: import('react').ForwardRefExoticComponent<Omit<import('react').PropsWithChildren<import('./interface').MenuProps & import('react').HTMLAttributes<HTMLDivElement>>, "ref"> & import('react').RefAttributes<HTMLDivElement>>;
    Submenu: import('react').ForwardRefExoticComponent<Omit<import('react').PropsWithChildren<import('./interface').VerticalSubMenuProps & import('react').HTMLAttributes<HTMLDivElement>>, "ref"> & import('react').RefAttributes<HTMLDivElement>>;
    SubMenuContent: import('react').ForwardRefExoticComponent<Omit<import('react').PropsWithChildren<import('./interface').SubMenuContentProps>, "ref"> & import('react').RefAttributes<HTMLDivElement>>;
    SubMenuList: import('react').ForwardRefExoticComponent<Omit<import('react').PropsWithChildren<import('./interface').SubMenuListProps>, "ref"> & import('react').RefAttributes<HTMLDivElement>>;
    MenuItem: import('react').ForwardRefExoticComponent<Omit<import('react').PropsWithChildren<import('./interface').MenuItemProps>, "ref"> & import('react').RefAttributes<HTMLDivElement>>;
    MenuContext: import('react').Context<Partial<import('./interface-context').MenuContextProps>>;
    SubMenuContext: import('react').Context<Partial<import('./interface-context').SubMenuContextProps>>;
};
export { VerticalMenu };
export * from './interface';
