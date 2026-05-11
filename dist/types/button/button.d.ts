import { default as React } from 'react';
import { ButtonProps } from './interface';
declare const ForwardRefButton: React.ForwardRefExoticComponent<Omit<React.PropsWithChildren<ButtonProps>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
export declare const Button: typeof ForwardRefButton;
export {};
