"use client";
import { useState as C, useRef as g } from "react";
import { useMergeValue as D } from "../hooks/use-merge-value.mjs";
import { formatValue as d } from "./utils/formatValue.mjs";
import { isLengthExceeds as k } from "./utils/isLengthExceeds.mjs";
import { contains as m } from "../mini-floating-ui/utils/contains.mjs";
function G(n) {
  const { maxLength: o } = n, a = o == null ? void 0 : o.length, c = o != null && o.errorOnly ? void 0 : a, [v, h] = C(!1), s = g({}), e = g(null), [u, i] = D("", {
    defaultValue: "defaultValue" in n ? d(n.defaultValue, c) : void 0,
    value: "value" in n ? d(n.value, c) : void 0
  }), V = (t, r) => {
    var f;
    "value" in n || i(t), (f = n.onChange) == null || f.call(n, t, r);
  }, M = u == null ? void 0 : u.length, l = k({ mergedMaxLength: c, valueLength: M, trueMaxLength: a });
  return {
    status: n.status || (l ? "error" : void 0),
    setFocus: h,
    isFocused: v,
    inputRef: s,
    inputWrapperRef: e,
    hasLengthError: l,
    value: u,
    setValue: i,
    onMouseDown: (t) => {
      t.target.tagName !== "INPUT" && e.current && m(e == null ? void 0 : e.current, t == null ? void 0 : t.target) && t.preventDefault();
    },
    onClick: (t) => {
      var r;
      e.current && m(e.current, t == null ? void 0 : t.target) && ((r = s.current) == null || r.focus());
    },
    onChange: V
  };
}
export {
  G as useInputGroup
};
