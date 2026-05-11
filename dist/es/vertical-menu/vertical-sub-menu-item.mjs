"use client";
import { jsx as h } from "react/jsx-runtime";
import { forwardRef as P, useContext as r } from "react";
import { MenuContext as k } from "./menu-context.mjs";
import { SubMenuContext as M } from "./sub-menu-context.mjs";
import { hasIntersection as N } from "../utils/has-intersection.mjs";
import { cs as S } from "../utils/classNames.mjs";
const j = P((a, c) => {
  const { children: m, disabled: i, value: e, className: l, selectedClassName: p = "", notSelectedClassName: u = "", onClick: t, ...d } = a, { onClickMenuItemContext: f, finalSelectedValuePath: C } = r(k), { keyPath: n } = r(M), s = n ? [...n, e] : [e], x = N(s, C);
  return /* @__PURE__ */ h("div", { ref: c, ...d, onClick: (o) => {
    o.stopPropagation(), t == null || t(o), f(o, { disabled: i, value: e, keyPath: s });
  }, className: S(x ? p : u, l), children: m });
});
export {
  j as VerticalMenuItem
};
