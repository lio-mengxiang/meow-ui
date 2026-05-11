"use client";
import { jsx as i } from "react/jsx-runtime";
import { useState as V } from "react";
import { CheckboxGroupContext as b } from "../checkboxGroupContext.mjs";
import { useMergeValue as C } from "../../hooks/use-merge-value.mjs";
function y(u) {
  const { disabled: s, children: c, readonly: f, onChange: l, ...d } = u, [e, h] = C([], {
    defaultValue: u.defaultValue,
    value: u.value
  }), [m, a] = V([]), x = function(r, o, n) {
    if (!Array.isArray(e)) {
      console.error("Checkbox.Group value must be an array");
      return;
    }
    const t = (e == null ? void 0 : e.slice()) || [];
    o ? t.push(r) : t.splice(e.indexOf(r), 1), h(t), l == null || l(
      t.filter((p) => m.indexOf(p) > -1),
      n
    );
  };
  return /* @__PURE__ */ i("div", { role: "checkboxgroup", ...d, children: /* @__PURE__ */ i(
    b.Provider,
    {
      value: {
        isCheckboxGroup: !0,
        checkboxGroupValue: e,
        onGroupChange: x,
        disabled: s,
        readonly: f,
        registerValue: (r) => {
          a((o) => Array.from(/* @__PURE__ */ new Set([...o, r])));
        },
        unRegisterValue: (r) => {
          a((o) => o.filter((n) => n !== r));
        }
      },
      children: c
    }
  ) });
}
export {
  y as Group
};
