import { findNode as s } from "./findNode.mjs";
import { getOffsetTop as p } from "./getOffsetTop.mjs";
import { getScrollLeft as m } from "./getScrollLeft.mjs";
import { getScrollTop as u } from "./getScrollTop.mjs";
import { isWindow as T } from "../../utils/is.mjs";
function x({ scrollContainer: c, targetId: r, offset: n, isScrolling: l }) {
  if (!r) return;
  const t = s(document, `#${CSS.escape(r)}`);
  if (!t) return;
  const o = c.current, f = u(o), i = p(t, o), e = f + i + n;
  l.current = !0, T(o) ? o.scrollTo(m(o), e) : o.scrollTop = e;
}
export {
  x as scrollIntoView
};
