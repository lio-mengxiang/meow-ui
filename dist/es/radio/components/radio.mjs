"use client";
import { jsx as s, jsxs as g } from "react/jsx-runtime";
import { useContext as b, useRef as v } from "react";
import { RadioGroupContext as P } from "../radioContext.mjs";
import { RadioContext as R } from "./context.mjs";
import { getMergeProps as y } from "../utils/getMergeProps.mjs";
import { useMergeValue as x } from "../../hooks/use-merge-value.mjs";
function q(c) {
  const o = b(P), d = y({ props: c, context: o }), { disabled: i, readonly: a, children: f, value: u, checked: p, onChange: l, ...r } = d, h = v(null), [n, m] = x(!1, {
    value: p,
    defaultValue: d.defaultChecked
  }), k = (e) => {
    var t;
    e.persist(), e.stopPropagation(), !(i || a) && (o.group ? (t = o == null ? void 0 : o.onChangeValue) == null || t.call(o, u, e) : !("checked" in c) && !n && m(!0), n || l == null || l(!0, e));
  }, C = function(e) {
    var t;
    if (i || a) {
      e.preventDefault();
      return;
    }
    (t = r == null ? void 0 : r.onClick) == null || t.call(r, e);
  };
  return /* @__PURE__ */ s(R.Provider, { value: { checked: n, disabled: i, readonly: a }, children: /* @__PURE__ */ g("label", { ...r, onClick: C, "aria-disabled": !!i, "aria-readonly": !!a, "aria-checked": !!n, children: [
    /* @__PURE__ */ s(
      "input",
      {
        ref: h,
        disabled: !!i,
        value: u,
        type: "radio",
        checked: !!n,
        onChange: k,
        onClick: (e) => {
          e.stopPropagation();
        },
        "aria-readonly": !!a
      }
    ),
    f
  ] }) });
}
export {
  q as Radio
};
