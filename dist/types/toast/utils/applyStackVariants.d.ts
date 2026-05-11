import { Variants } from 'motion/react';
import { Direction } from '../interface';
interface StackVariantsOptions {
    index: number;
    maxVisible: number;
    offset: number;
    expanded: boolean;
}
export declare const applyStackVariants: (options: StackVariantsOptions & {
    direction: Direction;
}) => Variants;
export {};
