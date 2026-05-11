"use client";
import { jsx as c } from "react/jsx-runtime";
import { usePaginationInnerContext as m } from "../../pagination-inner-context.mjs";
function f(t) {
  const { onPageNumberChange: i, allPages: a, current: s, disabled: n } = m(), { jumpPage: o, style: e, className: l, children: r } = t;
  return /* @__PURE__ */ c(
    "div",
    {
      style: e,
      className: l,
      onClick: () => {
        n || i == null || i(Math.min(a, Math.max(1, s + o)));
      },
      "aria-disabled": n,
      children: r
    }
  );
}
export {
  f as PaginationEllipsis
};
