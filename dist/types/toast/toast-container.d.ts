import { StoreInstance, ToastProps, Direction } from './interface';
export declare const ToastContainer: (props: ToastProps & {
    store: StoreInstance;
    stack?: boolean;
    stackIndex?: number;
    stackMaxVisible?: number;
    stackOffset?: number;
    stackExpanded?: boolean;
    direction?: Direction;
}) => import("react/jsx-runtime").JSX.Element;
