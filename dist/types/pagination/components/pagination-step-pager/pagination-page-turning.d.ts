import { CSSProperties, ReactNode } from 'react';
export interface PaginationStepPagerProps {
    className?: string;
    style?: CSSProperties;
    children?: ReactNode;
    type: 'prev' | 'next';
}
export declare function PaginationPageTurning(props: PaginationStepPagerProps): import("react/jsx-runtime").JSX.Element;
