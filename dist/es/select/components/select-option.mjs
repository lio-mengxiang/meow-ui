import { jsx as C } from "react/jsx-runtime";
import { useSelectInnerContext as f } from "../inner-context.mjs";
function A({ item: l, children: c, activeClassName: a, ...e }) {
  const { isMultipleMode: i, handleOptionClick: u, selectedValue: o, valueActive: v, setValueActive: d } = f(), t = i ? o.indexOf(l.value) !== -1 : o === l.value, p = l.value === v;
  return /* @__PURE__ */ C(
    "div",
    {
      role: "option",
      "aria-selected": t,
      ...e,
      className: `${e.className || ""} ${p ? a : ""}`,
      onClick: (s) => {
        var n;
        u(l.value, l.disabled), (n = e == null ? void 0 : e.onClick) == null || n.call(e, s);
      },
      onMouseEnter: () => {
        d(l.value);
      },
      children: c
    }
  );
}
export {
  A as SelectOption
};
