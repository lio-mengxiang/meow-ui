import { jsx as p } from "react/jsx-runtime";
import { usePaginationInnerContext as r } from "../pagination-inner-context.mjs";
function g({ children: n, ...o }) {
  const { disabled: i, pageSize: t, sizeOptions: e, onPageSizeChange: a } = r();
  return /* @__PURE__ */ p("div", { ...o, children: typeof n == "function" ? n({ sizeOptions: e, pageSize: t, disabled: i, onPageSizeChange: a }) : n });
}
export {
  g as PaginationOption
};
