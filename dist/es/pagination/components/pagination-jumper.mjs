"use client";
import { jsx as d } from "react/jsx-runtime";
import { usePaginationInnerContext as f } from "../pagination-inner-context.mjs";
import { useJumperStore as g } from "../store/use-jumper-store.mjs";
import { InputComponent as c } from "../../input/input.mjs";
import { isUndefined as h } from "../../utils/is.mjs";
function J(i) {
  const { showCurrent: e, className: a, style: s } = i, { current: n, disabled: m, allPages: o, onPageNumberChange: u } = f(), { inputText: t, inputRef: p, handleChange: l, handleJump: r } = g(
    {
      allPages: o,
      current: n,
      onPageNumberChange: u,
      showCurrent: e
    },
    e ? n : void 0
  );
  return /* @__PURE__ */ d(
    c,
    {
      ref: p,
      value: h(t) ? void 0 : t.toString(),
      disabled: m || !o,
      onChange: l,
      onPressEnter: r,
      onBlur: r,
      className: a,
      style: s
    }
  );
}
export {
  J as PaginationJumper
};
