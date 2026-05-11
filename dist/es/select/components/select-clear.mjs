import { jsx as e } from "react/jsx-runtime";
import { useSelectInnerContext as f } from "../inner-context.mjs";
function m({ children: p, ...i }) {
  const { readOnly: a, disabled: u, popupVisible: r, handleClearClick: c, value: o, isMultipleMode: d } = f();
  return u || a || d && Array.isArray(o) && o.length === 0 || !d && !o ? null : /* @__PURE__ */ e(
    "div",
    {
      "aria-hidden": "true",
      "aria-disabled": !!u,
      "aria-readonly": !!a,
      "data-visible": r,
      ...i,
      onMouseDown: (l) => {
        var n;
        l.stopPropagation(), (n = i == null ? void 0 : i.onMouseDown) == null || n.call(i, l);
      },
      onClick: (l) => {
        var n;
        c(l), (n = i == null ? void 0 : i.onClick) == null || n.call(i, l);
      },
      children: p
    }
  );
}
export {
  m as SelectClear
};
