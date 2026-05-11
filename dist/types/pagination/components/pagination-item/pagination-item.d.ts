import { CSSProperties, ReactNode } from 'react';
export interface PaginationInnerItemProps {
    className?: string;
    style?: CSSProperties;
    pageNum: number;
    children?: ReactNode | ((page: number, { isActive, disabled }: {
        isActive: boolean;
        disabled: boolean;
    }) => ReactNode);
}
export declare function PaginationItem(props: PaginationInnerItemProps): import("react/jsx-runtime").JSX.Element;
