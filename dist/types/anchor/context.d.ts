import { default as React, RefObject } from 'react';
export interface AnchorContextProps {
    currentId: string;
    onLinkClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>, href: string) => void;
    linkMap: RefObject<Map<string, HTMLElement>>;
}
export declare const AnchorContext: React.Context<AnchorContextProps>;
