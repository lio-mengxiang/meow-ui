"use client";
import { jsx as s } from "react/jsx-runtime";
import { forwardRef as d } from "react";
function f(r, e) {
  const { children: i, htmlType: l = "button", disabled: o, loading: u, onClick: t, ...c } = r;
  return /* @__PURE__ */ s("button", { ...c, ref: e, type: l, disabled: o, onClick: (n) => {
    if (u || o) {
      n.preventDefault();
      return;
    }
    t == null || t(n);
  }, children: i });
}
const a = d(f), b = a;
export {
  b as Button
};
