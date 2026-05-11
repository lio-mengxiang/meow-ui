import { left as l, top as m } from "../constants.mjs";
import { getVariation as f } from "../utils/getVariation.mjs";
import { getBasePlacement as d } from "../utils/getBasePlacement.mjs";
function y({ x: e, y: p }, t) {
  const o = t.devicePixelRatio || 1;
  return {
    x: Math.round(e * o) / o || 0,
    y: Math.round(p * o) / o || 0
  };
}
function u({
  // popper,
  // popperRect,
  // placement,
  // variation,
  offsets: e,
  position: p
  // isFixed,
}) {
  let { x: t = 0, y: o = 0 } = e;
  const n = e.hasOwnProperty("x"), r = e.hasOwnProperty("y"), i = l, s = m, a = window, c = {
    position: p
  };
  return { x: t, y: o } = y({ x: t, y: o }, window), {
    ...c,
    [s]: r ? "0" : "",
    [i]: n ? "0" : "",
    // Layer acceleration can disable subpixel rendering which causes slightly
    // blurry text on low PPI displays, so we want to use 2D transforms
    // instead
    transform: (a.devicePixelRatio || 1) <= 1 ? `translate(${t}px, ${o}px)` : `translate3d(${t}px, ${o}px, 0)`
  };
}
function x({ state: e }) {
  d(e.placement), f(e.placement), e.elements.popper, e.rects.popper, e.options.strategy, e.modifiersData.popperOffsets != null && (e.styles.popper = {
    ...e.styles.popper,
    ...u({
      offsets: e.modifiersData.popperOffsets,
      position: e.options.strategy
    })
  });
}
const O = {
  name: "computeStyles",
  fn: x,
  data: {}
};
export {
  O as default,
  u as mapToStyles,
  y as roundOffsetsByDPR
};
