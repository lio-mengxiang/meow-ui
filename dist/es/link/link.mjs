"use client";
import { jsx as d } from "react/jsx-runtime";
import { forwardRef as n } from "react";
function k(c, s) {
  const { children: f, disabled: l, onClick: o, ...a } = c;
  return /* @__PURE__ */ d("a", { ...a, ref: s, onClick: (r) => {
    var i;
    if (l) {
      (i = r == null ? void 0 : r.preventDefault) == null || i.call(r);
      return;
    }
    o == null || o(r);
  }, children: f });
}
const p = n(k), h = p;
export {
  h as Link
};
