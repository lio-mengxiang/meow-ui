export declare function usePagination({ allPages, current, bufferSize }: {
    allPages: number;
    current: number;
    bufferSize?: number;
}): {
    pages: number[];
    shouldShowFirst: boolean;
    shouldShowPrevEllipsis: boolean;
    shouldShowNextEllipsis: boolean;
    shouldShowLast: boolean;
};
