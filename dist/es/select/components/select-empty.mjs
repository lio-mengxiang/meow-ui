"use client";
import { jsx as e, Fragment as i } from "react/jsx-runtime";
import { useSelectInnerContext as l } from "../inner-context.mjs";
function m({ children: t, ...n }) {
  const {
    childrenList: r
    // 这是经过 filterOption 筛选后的列表
  } = l();
  return /* @__PURE__ */ e(i, { children: r.length > 0 ? null : /* @__PURE__ */ e("div", { ...n, children: t }) });
}
export {
  m as SelectEmpty
};
