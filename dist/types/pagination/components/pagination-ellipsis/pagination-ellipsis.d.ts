import { CSSProperties, ReactNode } from 'react';
export interface PaginationInnerEllipsisProps {
    className?: string;
    style?: CSSProperties;
    children?: ReactNode;
    jumpPage: number;
}
export declare function PaginationEllipsis(props: PaginationInnerEllipsisProps): import("react/jsx-runtime").JSX.Element;
