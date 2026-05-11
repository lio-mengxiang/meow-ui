import { BasePlacement, Modifier, Offsets, PositioningStrategy, Rect, Variation } from '../interface';
export declare const unsetSides: {
    top: string;
    right: string;
    bottom: string;
    left: string;
};
export declare function roundOffsetsByDPR({ x, y }: {
    x: any;
    y: any;
}, win: Window): Offsets;
export declare function mapToStyles({ offsets, position, }: {
    popper: HTMLElement;
    popperRect: Rect;
    placement: BasePlacement;
    variation?: Variation;
    offsets: Partial<{
        x: number;
        y: number;
        centerOffset: number;
    }>;
    position: PositioningStrategy;
    isFixed: boolean;
}): {
    transform: string;
    position: PositioningStrategy;
};
export type ComputeStylesModifier = Modifier<'computeStyles', any>;
declare const _default: ComputeStylesModifier;
export default _default;
