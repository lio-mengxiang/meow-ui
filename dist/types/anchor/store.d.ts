import { default as React } from 'react';
import { AnchorProps } from './interface';
interface StoreProps {
    propScrollContainer: AnchorProps['scrollContainer'];
    onChange: AnchorProps['onChange'];
    offset: AnchorProps['offset'];
    queryKey?: AnchorProps['queryKey'];
    isCloseInitAnchor?: AnchorProps['isCloseInitAnchor'];
}
export declare function useStore({ propScrollContainer, onChange, offset, queryKey, isCloseInitAnchor, }: StoreProps): {
    onScroll: import('..').TrailingThrottledFunction<() => void>;
    currentId: string;
    onLinkClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>, targetId: string) => void;
    wrapperRef: React.RefObject<HTMLDivElement>;
    linkMap: React.RefObject<Map<string, HTMLElement>>;
};
export {};
