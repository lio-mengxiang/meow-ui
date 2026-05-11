"use client";
import { jsx as a } from "react/jsx-runtime";
import { RadioGroupContext as s } from "../radioContext.mjs";
import { useMergeValue as V } from "../../hooks/use-merge-value.mjs";
function C(e) {
  const { name: t, children: i, type: l = "radio", disabled: n, readonly: d, onChange: o, ...f } = e, [u, m] = V(void 0, {
    defaultValue: e.defaultValue,
    value: e.value
  }), c = (r, v) => {
    r !== u && ("value" in e || m(r), o == null || o(r, v));
  };
  return /* @__PURE__ */ a("div", { role: "radiogroup", ...f, children: /* @__PURE__ */ a(
    s.Provider,
    {
      value: {
        onChangeValue: c,
        type: l,
        value: u,
        disabled: n,
        readonly: d,
        group: !0,
        name: t
      },
      children: i
    }
  ) });
}
export {
  C as RadioGroup
};
