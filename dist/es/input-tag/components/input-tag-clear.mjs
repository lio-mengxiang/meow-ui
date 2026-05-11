"use client";
import { jsx as s } from "react/jsx-runtime";
import { useInputInnerTagContext as u } from "../inner-context.mjs";
function g({ children: d, onClick: t, ...o }) {
  const { value: r, disabled: n, readOnly: e, focused: i, handleClearClick: l } = u();
  return n || e || !(r != null && r.length) ? null : /* @__PURE__ */ s(
    "div",
    {
      ...o,
      onClick: (a) => {
        if (a.stopPropagation(), n || e || !(r != null && r.length)) return null;
        l(a), t == null || t(a);
      },
      "aria-disabled": !!n,
      "aria-readonly": !!e,
      "data-focused": !!i,
      children: d
    }
  );
}
export {
  g as InputTagClear
};
