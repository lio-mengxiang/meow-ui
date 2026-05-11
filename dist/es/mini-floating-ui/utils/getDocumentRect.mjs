import { getDocumentElement as s } from "./getDocumentElement.mjs";
import { getWindowScroll as m } from "./getWindowScroll.mjs";
import { getWindowScrollBarX as d } from "./getWindowScrollBarX.mjs";
function f(c) {
  var i;
  const t = s(c), l = m(), o = (i = c.ownerDocument) == null ? void 0 : i.body, n = Math.max(t.scrollWidth, t.clientWidth, o.scrollWidth, o.clientWidth), r = Math.max(t.scrollHeight, t.clientHeight, o.scrollHeight, o.clientHeight), e = -l.scrollLeft + d(c), h = -l.scrollTop;
  return { width: n, height: r, x: e, y: h };
}
export {
  f as getDocumentRect
};
