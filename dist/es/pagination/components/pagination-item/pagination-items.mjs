"use client";
import { jsx as n, Fragment as r } from "react/jsx-runtime";
import { PaginationItem as a } from "./pagination-item.mjs";
import { usePaginationInnerContext as m } from "../../pagination-inner-context.mjs";
function g(i) {
  const { pages: e } = m();
  return /* @__PURE__ */ n(r, { children: e.map((t) => /* @__PURE__ */ n(a, { pageNum: t, ...i, children: (o) => /* @__PURE__ */ n("span", { children: o }) }, t)) });
}
export {
  g as PaginationItems
};
