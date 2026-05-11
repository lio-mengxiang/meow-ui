"use client";
import { jsx as l } from "react/jsx-runtime";
import { forwardRef as x, useContext as h, useRef as C, useEffect as R } from "react";
import { AnchorContext as g } from "./context.mjs";
import { addLink as k } from "./utils/addLink.mjs";
import { removeLink as v } from "./utils/removeLink.mjs";
import { cs as N } from "../utils/classNames.mjs";
import { useComposedRefs as A } from "../hooks/use-composed-refs.mjs";
const b = x((m, a) => {
  const c = h(g), { onLinkClick: t, linkMap: o, currentId: i } = c, { onClick: e, targetId: r, children: f, className: p, activeClassName: d, ...u } = m, n = C(null);
  return R(() => (k(o, r, n.current), () => {
    v(o, r);
  }), [r, o]), /* @__PURE__ */ l(
    "div",
    {
      ref: A(a, n),
      ...u,
      onClick: (s) => {
        s.stopPropagation(), e == null || e(s), t == null || t(s, r);
      },
      "data-target-id": r,
      className: N(p, { [d]: i === r }),
      children: f
    }
  );
});
export {
  b as AnchorLink
};
