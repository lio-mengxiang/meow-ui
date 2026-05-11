import { RefObject } from 'react';
interface IGetEleInViewport {
    scrollContainer: RefObject<HTMLElement | Window>;
    linkMap: RefObject<Map<string, HTMLElement>>;
}
/**
 * find the first anchor element which is show in the scrollContainer
 */
export declare function getEleInViewport({ linkMap, scrollContainer }: IGetEleInViewport): HTMLElement;
export {};
