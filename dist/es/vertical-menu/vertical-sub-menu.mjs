"use client";
import { jsx as s } from "react/jsx-runtime";
import { forwardRef as S, useContext as l } from "react";
import { MenuContext as b } from "./menu-context.mjs";
import { SubMenuContext as c } from "./sub-menu-context.mjs";
import { hasIntersection as k } from "../utils/has-intersection.mjs";
const j = S((u, a) => {
  const { children: d, disabled: o, value: e, ...p } = u, { finalOpenedSubMenuValues: m, onClickSubMenuContext: f, finalSelectedValuePath: h } = l(b), { keyPath: n, level: r } = l(c), v = m.includes(e), P = r !== void 0 ? r + 1 : 0, t = n ? [...n, e] : [e], x = k(t, h), C = (i) => {
    i.stopPropagation(), f(i, { disabled: o, value: e, keyPath: t });
  };
  return /* @__PURE__ */ s(c.Provider, { value: { disabled: o, value: e, isOpen: v, keyPath: t, level: P, isSelected: x }, children: /* @__PURE__ */ s("div", { ref: a, ...p, onClick: C, children: d }) });
});
export {
  j as VerticalSubMenu
};
