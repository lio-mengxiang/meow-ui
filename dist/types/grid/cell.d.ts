import { default as React } from 'react';
import { ResponsiveValue } from './interface';
interface CellProps {
    className?: string;
    width?: number | ResponsiveValue;
    height?: number | ResponsiveValue;
    defaultWidth?: number;
    defaultHeight?: number;
    top?: number | string;
    left?: number | string;
    middle?: boolean;
    center?: boolean;
    area?: string;
    children: React.ReactNode;
}
export declare const Cell: React.FC<CellProps>;
export {};
