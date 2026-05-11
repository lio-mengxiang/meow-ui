"use client";
import { useRef as a } from "react";
import { getHotkeyHandler as x } from "../../utils/get-hotkey-handler.mjs";
import { Backspace as F } from "../../utils/keycode.mjs";
import { CLEAR as L } from "../constants.mjs";
import { useMergeValue as l } from "../../hooks/use-merge-value.mjs";
import { isUndefined as g } from "../../utils/is.mjs";
import { formatValue as V } from "../utils/formatValue.mjs";
import { valueChangeHandler as M } from "../utils/valueChangeHandler.mjs";
import { tagCloseHandler as w } from "../utils/tagCloseHandler.mjs";
function z(v) {
  const {
    defaultValue: n,
    propsValue: u,
    propsInputValue: h,
    readOnly: s,
    disabled: p,
    onRemove: C,
    onChange: i,
    labelInValue: f,
    propsFocused: H
  } = v, d = a(null), I = a(null), k = a(null), [m, b] = l(!1, {
    value: H
  }), [o, r] = l([], {
    defaultValue: g(n) ? void 0 : V(n),
    value: g(u) ? void 0 : V(u)
  }), [y, R] = l("", {
    value: h
  }), S = (t) => {
    var e;
    t.stopPropagation(), M({
      disabled: p,
      readOnly: s,
      setValue: r,
      value: [],
      onChange: i,
      labelInValue: f,
      reason: L
    }), m || (e = d.current) == null || e.focus();
  }, T = x(
    /* @__PURE__ */ new Map([
      [
        F.code,
        (t) => {
          if (!t.target.value && o.length)
            for (let e = o.length - 1; e >= 0; e--) {
              const c = o[e];
              if (c.disabled !== !1) {
                w({
                  item: c,
                  index: e,
                  event: t,
                  onRemove: C,
                  value: o,
                  disabled: p,
                  readOnly: s,
                  setValue: r,
                  onChange: i,
                  labelInValue: f
                });
                return;
              }
            }
        }
      ]
    ])
  );
  return {
    refInput: d,
    refWrapper: I,
    refTSLastSeparateTriggered: k,
    focused: m,
    setFocused: b,
    value: o,
    setValue: r,
    inputValue: y,
    setInputValue: R,
    hotkeyHandler: T,
    handleClearClick: S
  };
}
export {
  z as useInputTagStore
};
