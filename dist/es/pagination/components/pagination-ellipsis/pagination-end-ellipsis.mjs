"use client";
import { jsx as i, Fragment as r } from "react/jsx-runtime";
import { PaginationEllipsis as s } from "./pagination-ellipsis.mjs";
import { usePaginationInnerContext as p } from "../../pagination-inner-context.mjs";
function u(n) {
  const { bufferSize: t, shouldShowNextEllipsis: o } = p(), e = t * 2 + 1;
  return /* @__PURE__ */ i(r, { children: o && /* @__PURE__ */ i(s, { ...n, jumpPage: e }) });
}
export {
  u as PaginationEndEllipsis
};
