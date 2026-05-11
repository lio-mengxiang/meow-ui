"use client";
import { jsx as d, jsxs as b } from "react/jsx-runtime";
import { useContext as v, useRef as P, useEffect as y } from "react";
import { CheckboxGroupContext as V } from "../checkboxGroupContext.mjs";
import { CheckboxContext as R } from "./context.mjs";
import { getMergeProps as j } from "../utils/getMergeProps.mjs";
import { useMergeValue as M } from "../../hooks/use-merge-value.mjs";
function z(f) {
  const o = v(V), { onGroupChange: i } = o, a = j({ props: f, context: o }), { disabled: r, children: k, readonly: c, value: n, checked: p, onChange: l, indeterminate: h, ...t } = a, m = P(null), [s, C] = M(!1, {
    value: p,
    defaultValue: a.defaultChecked
  });
  y(() => (o.registerValue(n), () => {
    o.unRegisterValue(n);
  }), [n]);
  const x = function(e) {
    e.persist(), e.stopPropagation(), !(r || c) && (o.isCheckboxGroup ? i == null || i(a.value, e.target.checked, e) : C(e.target.checked), l == null || l(e.target.checked, e));
  }, g = function(e) {
    var u;
    if (r || c) {
      e.preventDefault();
      return;
    }
    (u = t == null ? void 0 : t.onClick) == null || u.call(t, e);
  };
  return /* @__PURE__ */ d(R.Provider, { value: { checked: s, disabled: r, indeterminate: h, readonly: c }, children: /* @__PURE__ */ b("label", { ...t, onClick: g, "aria-disabled": !!r, "aria-readonly": !!c, "aria-checked": !!s, children: [
    /* @__PURE__ */ d(
      "input",
      {
        value: n,
        disabled: !!r,
        ref: m,
        checked: !!s,
        onChange: x,
        onClick: (e) => e.stopPropagation(),
        type: "checkbox",
        "aria-readonly": !!c
      }
    ),
    k
  ] }) });
}
export {
  z as Checkbox
};
