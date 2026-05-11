import { getBoundingClientRect as m } from "./getBoundingClientRect.mjs";
import { getDocumentElement as p } from "./getDocumentElement.mjs";
import { getNodeName as s } from "./getNodeName.mjs";
import { getNodeScroll as f } from "./getNodeScroll.mjs";
import { isHTMLElement as g } from "./isHTMLElement.mjs";
import { isScrollParent as d } from "./isScrollParent.mjs";
import { getWindowScrollBarX as h } from "./getWindowScrollBarX.mjs";
function N(c, o, n = !1) {
  const l = g(o), i = p(o), e = m(c);
  let r = { scrollLeft: 0, scrollTop: 0 }, t = { x: 0, y: 0 };
  return (l || !l && !n) && ((s(o) !== "body" || // https://github.com/popperjs/popper-core/issues/1078
  d(i)) && (r = f(o)), l ? (t = m(o), t.x += o.clientLeft, t.y += o.clientTop) : i && (t.x = h(i))), {
    x: e.left + r.scrollLeft - t.x,
    y: e.top + r.scrollTop - t.y,
    width: e.width,
    height: e.height
  };
}
export {
  N as getCompositeRect
};
