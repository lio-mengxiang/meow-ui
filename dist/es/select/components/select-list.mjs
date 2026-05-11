"use client";
import { jsx as r, Fragment as i } from "react/jsx-runtime";
import { useSelectInnerContext as c } from "../inner-context.mjs";
function s({ children: t }) {
  const {
    childrenList: e
    // 这是经过 filterOption 筛选后的列表
  } = c();
  return /* @__PURE__ */ r(i, { children: e.length > 0 ? e.map((n, o) => typeof t == "function" ? t(n, o) : t) : null });
}
export {
  s as SelectList
};
