"use client";
import { useMergeValue as c } from "../hooks/use-merge-value.mjs";
function b(i) {
  const { onVisibilityChange: e, disabled: s } = i, [l, n] = c(!1, {
    defaultValue: i.defaultVisibility,
    value: i.visibility
  }), o = (t) => {
    "visibility" in i || n(t), e == null || e(t);
  };
  return {
    visibility: l,
    IconProps: {
      onClick: () => {
        s || o(!l);
      },
      // Prevent loss of focus
      onMouseUp: (t) => t.preventDefault()
    }
  };
}
export {
  b as usePasswordStore
};
