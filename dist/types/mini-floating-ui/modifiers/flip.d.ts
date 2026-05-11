import { Modifier, Padding, Placement, Boundary, RootBoundary } from '../interface';
export type Options = {
    mainAxis: boolean;
    altAxis: boolean;
    fallbackPlacements: Array<Placement>;
    padding: Padding;
    boundary: Boundary;
    rootBoundary: RootBoundary;
    allowedAutoPlacements: Array<Placement>;
};
export type FlipModifier = Modifier<'flip', Options>;
declare const _default: FlipModifier;
export default _default;
