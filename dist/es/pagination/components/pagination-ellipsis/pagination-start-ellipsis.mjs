"use client";
import { jsx as i, Fragment as e } from "react/jsx-runtime";
import { PaginationEllipsis as s } from "./pagination-ellipsis.mjs";
import { usePaginationInnerContext as p } from "../../pagination-inner-context.mjs";
function u(t) {
  const { bufferSize: n, shouldShowPrevEllipsis: o } = p(), r = n * 2 + 1;
  return /* @__PURE__ */ i(e, { children: o && /* @__PURE__ */ i(s, { ...t, jumpPage: -r }) });
}
export {
  u as PaginationStartEllipsis
};
