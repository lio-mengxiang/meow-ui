"use client";
import { useRef as p, useState as g } from "react";
function v({
  value: n,
  maxLength: l,
  onChange: s,
  onKeyDown: a,
  onPressEnter: u,
  normalizeHandler: c
}) {
  const e = p(!1), [f, r] = g(""), o = (t, i) => {
    s && // Prevents onchange from being triggered twice
    t !== n && (l === void 0 || t.length <= l) && s(t, i);
  };
  return {
    compositionValue: f,
    triggerValueChange: o,
    handleCompositionStart: () => {
      e.current = !0;
    },
    handleCompositionEnd: (t) => {
      e.current = !1, r(void 0), o(t.target.value, t);
    },
    handleValueChange: (t) => {
      const i = t.target.value;
      e.current ? r(i) : (f && r(void 0), o(i, t));
    },
    // intercept handleKeyDown without affecting the default behavior during input chinese
    handleKeyDown: (t) => {
      const i = t.key;
      if (!e.current && (a == null || a(t), i === "Enter" && (u == null || u(t.target.value, t), c))) {
        const d = c("onPressEnter")(t.target.value);
        o(d, t);
      }
    }
  };
}
export {
  v as useComposition
};
