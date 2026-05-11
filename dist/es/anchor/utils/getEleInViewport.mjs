import { findNode as l } from "./findNode.mjs";
import { getContainerElement as p } from "./getContainerElement.mjs";
import { isWindow as u } from "../../utils/is.mjs";
function E({ linkMap: c, scrollContainer: s }) {
  const o = s.current, m = p(o).getBoundingClientRect(), f = Array.from(c.current.keys()), n = [];
  for (const e of f) {
    const t = l(document, "#" + CSS.escape(e));
    if (t) {
      const { top: r } = t.getBoundingClientRect(), i = u(o) ? r : r - m.top;
      i >= 0 && n.push({ element: t, top: i });
    }
  }
  return n.length === 0 ? null : n.reduce((e, t) => e.top <= t.top ? e : t).element;
}
export {
  E as getEleInViewport
};
