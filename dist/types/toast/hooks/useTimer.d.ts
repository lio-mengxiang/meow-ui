import { StoreInstance, ToastProps } from '../interface';
export declare function useTimer(props: ToastProps & {
    store: StoreInstance;
    stackExpanded?: boolean;
    showProgress?: boolean;
}): {
    onMouseEnter: () => void;
    onMouseLeave: () => void;
    percent: number;
};
