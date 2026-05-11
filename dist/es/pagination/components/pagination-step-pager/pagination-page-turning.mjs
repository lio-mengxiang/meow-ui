"use client";
import { jsx as x } from "react/jsx-runtime";
import { Enter as y } from "../../../utils/keycode.mjs";
import { PREV as d } from "../../constants.mjs";
import { usePaginationInnerContext as P } from "../../pagination-inner-context.mjs";
function w(c) {
  const { allPages: t, disabled: f, current: n, onPageNumberChange: i } = P(), { type: a, children: m, className: u, style: p } = c;
  let e = !1;
  t === 0 ? e = !0 : a === d ? e = n <= 1 : e = n === t;
  const o = f || e;
  let r = n + (a === d ? -1 : 1);
  r = Math.max(0, Math.min(t, r));
  const s = () => {
    o || i == null || i(r);
  };
  return /* @__PURE__ */ x(
    "div",
    {
      onClick: s,
      tabIndex: o ? -1 : 0,
      onKeyDown: (l) => {
        (l.keyCode || l.which) === y.code && s();
      },
      "aria-disabled": o,
      className: u,
      style: p,
      children: m
    }
  );
}
export {
  w as PaginationPageTurning
};
