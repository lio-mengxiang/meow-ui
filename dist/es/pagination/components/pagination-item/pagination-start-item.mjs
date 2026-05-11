"use client";
import { jsx as t, Fragment as r } from "react/jsx-runtime";
import { PaginationItem as i } from "./pagination-item.mjs";
import { usePaginationInnerContext as e } from "../../pagination-inner-context.mjs";
function u(n) {
  const { shouldShowFirst: o } = e();
  return /* @__PURE__ */ t(r, { children: o && /* @__PURE__ */ t(i, { pageNum: 1, ...n }) });
}
export {
  u as PaginationStartItem
};
