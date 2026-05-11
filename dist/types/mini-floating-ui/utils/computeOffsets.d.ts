import { ClientRectObject, Offsets, Placement, PositioningStrategy, Rect } from '../interface';
export declare function computeOffsets({ reference, element, placement, }: {
    reference: Rect | ClientRectObject;
    element: Rect | ClientRectObject;
    strategy: PositioningStrategy;
    placement?: Placement;
}): Offsets;
