import { jsx as p } from "react/jsx-runtime";
import { useSelectInnerContext as u } from "../inner-context.mjs";
function b({ children: n, ...o }) {
  const { readOnly: d, disabled: e, popupVisible: l } = u();
  return /* @__PURE__ */ p(
    "div",
    {
      "aria-hidden": "true",
      "aria-disabled": !!e,
      "aria-readonly": !!d,
      "data-visible": l,
      ...o,
      onMouseDown: (i) => {
        var a;
        i.stopPropagation(), (a = o == null ? void 0 : o.onMouseDown) == null || a.call(o, i);
      },
      children: n
    }
  );
}
export {
  b as SelectAffix
};
