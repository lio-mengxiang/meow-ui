import { ReactNode } from 'react';
import { OptionData } from '../interface';
export declare function SelectList({ children }: {
    className?: string;
    children?: (props: OptionData, index: number) => ReactNode;
}): import("react/jsx-runtime").JSX.Element;
