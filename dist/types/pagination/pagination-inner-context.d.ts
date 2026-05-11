import { PaginationRootProps } from './interface';
interface PaginationInnerContextValue {
    allPages: number;
    current: PaginationRootProps['current'];
    total: PaginationRootProps['total'];
    bufferSize: PaginationRootProps['bufferSize'];
    disabled: PaginationRootProps['disabled'];
    onPageNumberChange: (pageNumber: number) => void;
    pageSize: PaginationRootProps['pageSize'];
    onPageSizeChange: PaginationRootProps['onPageSizeChange'];
    pageSizeChangeResetCurrent: PaginationRootProps['pageSizeChangeResetCurrent'];
    pages: number[];
    shouldShowFirst: boolean;
    shouldShowPrevEllipsis: boolean;
    shouldShowNextEllipsis: boolean;
    shouldShowLast: boolean;
    sizeOptions: PaginationRootProps['sizeOptions'];
}
export declare const PaginationInnerContext: import('react').Context<PaginationInnerContextValue>;
export declare const usePaginationInnerContext: () => PaginationInnerContextValue;
export {};
