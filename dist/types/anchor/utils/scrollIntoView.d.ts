import { RefObject } from 'react';
import { AnchorProps } from '../interface';
interface IScrollIntoView {
    scrollContainer: RefObject<HTMLElement | Window>;
    targetId?: string;
    offset: AnchorProps['offset'];
    isScrolling: RefObject<boolean>;
}
export declare function scrollIntoView({ scrollContainer, targetId, offset, isScrolling }: IScrollIntoView): void;
export {};
