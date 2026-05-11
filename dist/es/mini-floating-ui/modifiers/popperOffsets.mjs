import { computeOffsets as f } from "../utils/computeOffsets.mjs";
function r({ state: e, name: p }) {
  e.modifiersData[p] = f({
    reference: e.rects.reference,
    element: e.rects.popper,
    placement: e.placement
  });
}
const t = {
  name: "popperOffsets",
  fn: r,
  data: {}
};
export {
  t as default
};
