import { default as React } from 'react';
interface GridProps {
    className?: string;
    columns?: string | number;
    rows?: string | number;
    gap?: string;
    columnGap?: string;
    rowGap?: string;
    height?: string;
    minRowHeight?: string;
    flow?: 'row' | 'column' | 'row dense' | 'column dense';
    areas?: string[];
    justifyContent?: string;
    alignContent?: string;
    children: React.ReactNode;
}
export declare const Grid: React.FC<GridProps>;
export {};
