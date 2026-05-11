"use client";
import { jsx as v } from "react/jsx-runtime";
import { useImperativeHandle as P } from "react";
import { InputTagInnerContext as R } from "../inner-context.mjs";
import { useInputTagStore as j } from "../store/useInputTagStore.mjs";
import { keepFocus as L } from "../utils/keepFocus.mjs";
const O = {
  validate: (u, n) => u && n.every((l) => l.value !== u)
};
function E(u) {
  const {
    defaultValue: n,
    value: l,
    inputValue: I,
    readOnly: d,
    disabled: p,
    onRemove: c,
    onChange: f,
    labelInValue: m,
    onClick: s,
    children: g,
    maxTagCount: V,
    focused: b,
    disableInput: T,
    ref: h,
    validate: C = O.validate,
    tokenSeparators: k,
    ...r
  } = u, {
    refWrapper: i,
    refInput: a,
    refTSLastSeparateTriggered: x,
    focused: t,
    setFocused: y,
    value: S,
    setValue: F,
    inputValue: w,
    setInputValue: D,
    hotkeyHandler: H,
    handleClearClick: M
  } = j({
    defaultValue: n,
    propsValue: l,
    propsInputValue: I,
    readOnly: d,
    disabled: p,
    onRemove: c,
    onChange: f,
    labelInValue: m,
    propsFocused: b
  });
  return P(h, () => ({
    blur: () => {
      var e;
      return (e = a.current) == null ? void 0 : e.blur();
    },
    focus: () => {
      var e;
      return (e = a.current) == null ? void 0 : e.focus();
    },
    dom: i.current
  }), [a, i]), /* @__PURE__ */ v(
    R.Provider,
    {
      value: {
        refInput: a,
        refTSLastSeparateTriggered: x,
        focused: t,
        setFocused: y,
        value: S,
        setValue: F,
        inputValue: w,
        setInputValue: D,
        hotkeyHandler: H,
        readOnly: d,
        disabled: p,
        disableInput: T,
        onRemove: c,
        labelInValue: m,
        maxTagCount: V,
        handleClearClick: M,
        onChange: f,
        validate: C,
        tokenSeparators: k
      },
      children: /* @__PURE__ */ v(
        "div",
        {
          ...r,
          ref: i,
          onMouseDown: (e) => {
            var o;
            t && L(e), (o = r == null ? void 0 : r.onMouseDown) == null || o.call(r, e);
          },
          onClick: (e) => {
            var o;
            t || (o = a.current) == null || o.focus(), s == null || s(e);
          },
          "aria-disabled": !!p,
          "aria-readonly": !!d,
          "data-focused": !!t,
          children: g
        }
      )
    }
  );
}
export {
  E as InputTagRoot
};
