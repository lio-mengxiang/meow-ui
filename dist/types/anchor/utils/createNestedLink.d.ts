import { AnchorLinkProps } from '../interface';
interface NestedAnchorLinkProps extends AnchorLinkProps {
    items?: NestedAnchorLinkProps[];
}
export declare function createNestedLink(items?: NestedAnchorLinkProps[]): import("react/jsx-runtime").JSX.Element[];
export {};
