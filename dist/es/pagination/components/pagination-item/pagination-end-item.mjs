"use client";
import { jsx as n, Fragment as i } from "react/jsx-runtime";
import { PaginationItem as r } from "./pagination-item.mjs";
import { usePaginationInnerContext as a } from "../../pagination-inner-context.mjs";
function u(t) {
  const { allPages: o, shouldShowLast: e } = a();
  return /* @__PURE__ */ n(i, { children: e && /* @__PURE__ */ n(r, { pageNum: o, ...t }) });
}
export {
  u as PaginationEndItem
};
