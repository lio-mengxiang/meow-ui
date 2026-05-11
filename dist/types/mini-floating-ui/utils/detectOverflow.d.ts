import { Placement, Boundary, RootBoundary, Context, State, SideObject, PositioningStrategy } from '../interface';
export type Options = {
    placement: Placement;
    strategy: PositioningStrategy;
    boundary: Boundary;
    rootBoundary: RootBoundary;
    elementContext: Context;
    altBoundary: boolean;
};
export declare function detectOverflow(state: Partial<State>, options?: Partial<Options>): SideObject;
