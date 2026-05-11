import { placements as c, left as a, right as p, top as m } from "../constants.mjs";
import { getBasePlacement as u } from "../utils/getBasePlacement.mjs";
function l(e, s, n) {
  const o = u(e), i = [a, m].indexOf(o) >= 0 ? -1 : 1;
  let [t, f] = typeof n == "function" ? n({
    ...s,
    placement: e
  }) : n;
  return t = t || 0, f = (f || 0) * i, [a, p].indexOf(o) >= 0 ? { x: f, y: t } : { x: t, y: f };
}
function x({ state: e, options: s, name: n }) {
  const { offset: o = [0, 0] } = s, i = c.reduce((r, d) => (r[d] = l(d, e.rects, o), r), {}), { x: t, y: f } = i[e.placement];
  e.modifiersData.popperOffsets != null && (e.modifiersData.popperOffsets.x += t, e.modifiersData.popperOffsets.y += f), e.modifiersData[n] = i;
}
const O = {
  name: "offset",
  fn: x
};
export {
  O as default,
  l as distanceAndSkiddingToXY
};
