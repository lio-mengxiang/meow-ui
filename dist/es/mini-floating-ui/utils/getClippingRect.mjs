import { viewport as u } from "../constants.mjs";
import { listScrollParents as d } from "./listScrollParents.mjs";
import { isHTMLElement as C } from "./isHTMLElement.mjs";
import { getOffsetParent as a } from "./getOffsetParent.mjs";
import { isElement as m } from "./isElement.mjs";
import { getNodeName as x } from "./getNodeName.mjs";
import { contains as b } from "./contains.mjs";
import { getBoundingClientRect as E } from "./getBoundingClientRect.mjs";
import { rectToClientRect as s } from "./rectToClientRect.mjs";
import { getViewportRect as M } from "./getViewportRect.mjs";
import { getDocumentRect as P } from "./getDocumentRect.mjs";
import { getDocumentElement as w } from "./getDocumentElement.mjs";
function T(i) {
  const t = E(i);
  return t.top += i.clientTop, t.left += i.clientLeft, t.bottom = t.top + i.clientHeight, t.right = t.left + i.clientWidth, t.width = i.clientWidth, t.height = i.clientHeight, t.x = t.left, t.y = t.top, t;
}
function l(i, t, p) {
  return t === u ? s(M(i, p)) : m(t) ? T(t) : s(P(w(i)));
}
function y(i) {
  const t = d(i), n = ["absolute", "fixed"].indexOf(getComputedStyle(i).position) >= 0 && C(i) ? a(i) : i;
  return m(n) ? t.filter(
    (e) => m(e) && b(e, n) && x(e) !== "body"
  ) : [];
}
function j(i, t, p, n) {
  const g = [...t === "clippingParents" ? y(i) : [].concat(t), p], h = g[0], o = g.reduce(
    (r, c) => {
      const f = l(i, c, n);
      return r.top = Math.max(f.top, r.top), r.right = Math.min(f.right, r.right), r.bottom = Math.min(f.bottom, r.bottom), r.left = Math.max(f.left, r.left), r;
    },
    l(i, h, n)
  );
  return o.width = o.right - o.left, o.height = o.bottom - o.top, o.x = o.left, o.y = o.top, o;
}
export {
  j as getClippingRect
};
