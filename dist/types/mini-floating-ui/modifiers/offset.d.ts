import { Modifier, Rect, Offsets, Placement } from '../interface';
export type OffsetsFunction = ({ popper, reference, placement, }: {
    popper: Rect;
    reference: Rect;
    placement: Placement;
}) => [number, number];
type Offset = OffsetsFunction | [number, number];
export type Options = {
    offset: Offset;
};
export declare function distanceAndSkiddingToXY(placement: Placement, rects: {
    popper: Rect;
    reference: Rect;
}, offset: Offset): Offsets;
export type OffsetModifier = Modifier<'offset', Options>;
declare const _default: OffsetModifier;
export default _default;
