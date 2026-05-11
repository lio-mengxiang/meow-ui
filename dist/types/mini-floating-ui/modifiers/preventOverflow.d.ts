import { Boundary, RootBoundary, Modifier } from '../interface';
export type Options = {
    mainAxis: boolean;
    altAxis: boolean;
    boundary: Boundary;
    rootBoundary: RootBoundary;
    altBoundary: boolean;
};
export type PreventOverflowModifier = Modifier<'preventOverflow', Options>;
declare const _default: PreventOverflowModifier;
export default _default;
