"use client";
import { jsx as a } from "react/jsx-runtime";
import { forwardRef as l, useContext as i } from "react";
import { SubMenuContext as u } from "./sub-menu-context.mjs";
import { cs as d } from "../utils/classNames.mjs";
const N = l((e, t) => {
  const { children: s, className: o, selectedClassName: r = "", notSelectedClassName: n = "", ...c } = e, { isSelected: m } = i(u);
  return /* @__PURE__ */ a("div", { ref: t, ...c, className: d(m ? r : n, o), children: s });
});
export {
  N as VerticalSubMenuContent
};
