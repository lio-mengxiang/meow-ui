import { clippingParents as w, viewport as B, popper as e, reference as D, top as j, bottom as m, right as E } from "../constants.mjs";
import { computeOffsets as P } from "./computeOffsets.mjs";
import { getBoundingClientRect as T } from "./getBoundingClientRect.mjs";
import { getClippingRect as q } from "./getClippingRect.mjs";
import { rectToClientRect as z } from "./rectToClientRect.mjs";
function J(t, a = {}) {
  const {
    placement: f = t.placement,
    strategy: g = t.strategy,
    boundary: C = w,
    rootBoundary: d = B,
    elementContext: o = e,
    altBoundary: u = !1
  } = a, R = o === e ? D : e, i = t.rects.popper, x = t.elements[u ? R : o], n = q(x, C, d, g), s = T(t.elements.reference), O = P({
    reference: s,
    element: i,
    placement: f
  }), b = z({
    ...i,
    ...O
  }), r = o === e ? b : s, c = {
    top: n.top - r.top,
    bottom: r.bottom - n.bottom,
    left: n.left - r.left,
    right: r.right - n.right
  }, l = t.modifiersData.offset;
  if (o === e && l) {
    const y = l[f];
    Object.keys(c).forEach((p) => {
      const h = [E, m].indexOf(p) >= 0 ? 1 : -1, v = [j, m].indexOf(p) >= 0 ? "y" : "x";
      c[p] += y[v] * h;
    });
  }
  return c;
}
export {
  J as detectOverflow
};
