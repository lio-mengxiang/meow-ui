import { default as React } from 'react';
import { ModalStoreInstance } from '../store';
export declare function ModalProvider({ store, maskCls, maskStyle, focusLock, }: {
    store: ModalStoreInstance;
    maskCls?: string;
    maskStyle?: React.CSSProperties;
    focusLock?: boolean;
}): import("react/jsx-runtime").JSX.Element;
