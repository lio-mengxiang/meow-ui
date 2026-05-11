import { default as React } from 'react';
import { LinkProps } from './interface';
declare const ForwardRefLink: React.ForwardRefExoticComponent<Omit<React.PropsWithChildren<LinkProps>, "ref"> & React.RefAttributes<HTMLAnchorElement>>;
export declare const Link: typeof ForwardRefLink;
export {};
