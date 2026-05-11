"use client";
import { jsx as l } from "react/jsx-runtime";
import { Enter as m } from "../../../utils/keycode.mjs";
import { usePaginationInnerContext as p } from "../../pagination-inner-context.mjs";
function C(s) {
  const { current: a, disabled: t, onPageNumberChange: n } = p(), { className: d, style: f, children: e, pageNum: i } = s, r = a === i, c = (o) => {
    o.stopPropagation(), t || n == null || n(i);
  };
  return /* @__PURE__ */ l(
    "div",
    {
      className: d,
      style: f,
      onClick: c,
      tabIndex: t ? -1 : 0,
      onKeyDown: (o) => {
        (o.keyCode || o.which) === m.code && c(o);
      },
      "aria-disabled": t,
      "aria-current": r,
      children: typeof e == "function" ? e(i, { isActive: r, disabled: t }) : e
    }
  );
}
export {
  C as PaginationItem
};
