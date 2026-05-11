import { PaginationRootProps } from '../interface';
export declare function usePaginationStore(props: Pick<PaginationRootProps, 'total' | 'pageSize' | 'current' | 'sizeOptions' | 'defaultCurrent' | 'defaultPageSize' | 'disabled' | 'bufferSize' | 'onChange' | 'pageSizeChangeResetCurrent' | 'onPageSizeChange'>, allProps: PaginationRootProps): {
    allPages: number;
    current: number;
    setCurrent: import('react').Dispatch<import('react').SetStateAction<number>>;
    disabled: boolean;
    bufferSize: number;
    onPageNumberChange: (pageNumber: number) => void;
    pageSize: any;
    onPageSizeChange: (pageSize: any) => void;
};
