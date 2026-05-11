"use client";
import { jsx as a } from "react/jsx-runtime";
import { usePaginationInnerContext as u } from "../pagination-inner-context.mjs";
function l({ children: t, ...i }) {
  const { total: n, current: o, pageSize: e, allPages: r } = u();
  return /* @__PURE__ */ a("div", { ...i, children: typeof t == "function" ? t(n, [(o - 1) * e + 1, o * e], r) : n });
}
export {
  l as PaginationTotal
};
