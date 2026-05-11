"use client";
import { jsx as A } from "react/jsx-runtime";
import { useInputInnerTagContext as B } from "../inner-context.mjs";
import { InputComponent as E } from "../../input/input.mjs";
import { handleTokenSeparators as h } from "../utils/handleTokenSeparators.mjs";
import { tryAddInputValueToTag as C } from "../utils/tryAddInputValueToTag.mjs";
import { mergeRefs as H } from "../../hooks/use-merge-refs.mjs";
function q(V) {
  const {
    refInput: k,
    refTSLastSeparateTriggered: p,
    setFocused: y,
    value: r,
    setValue: l,
    inputValue: i,
    setInputValue: n,
    hotkeyHandler: v,
    readOnly: t,
    disabled: x,
    labelInValue: s,
    onChange: u,
    validate: d,
    tokenSeparators: T,
    disableInput: D
  } = B(), { placeholder: S, saveOnBlur: F, onInputChange: f, onKeyDown: m, onPaste: c, onFocus: b, onBlur: g, onPressEnter: I, className: w, style: O, ref: j } = V, a = x || D;
  return /* @__PURE__ */ A(
    E,
    {
      className: w,
      style: {
        outline: "none",
        backgroundColor: "transparent",
        ...O
      },
      autoComplete: "off",
      disabled: a,
      readOnly: t,
      ref: H(k, j),
      placeholder: r.length ? "" : S,
      autoFitWidth: !0,
      onPressEnter: async (e, o) => {
        i && o.preventDefault(), I == null || I(o), await C({
          validate: d,
          inputValue: i,
          value: r,
          setInputValue: n,
          disabled: a,
          readOnly: t,
          setValue: l,
          onChange: u,
          labelInValue: s
        });
      },
      onFocus: (e) => {
        !a && !t && (y(!0), b == null || b(e));
      },
      onBlur: async (e) => {
        y(!1), g == null || g(e), F && await C({
          validate: d,
          inputValue: i,
          value: r,
          setInputValue: n,
          disabled: a,
          readOnly: t,
          setValue: l,
          onChange: u,
          labelInValue: s
        }), n("");
      },
      value: i,
      onChange: (e, o) => {
        f == null || f(e, o), o.nativeEvent.inputType !== "insertFromPaste" && h({
          str: e,
          refTSLastSeparateTriggered: p,
          tokenSeparators: T,
          validate: d,
          value: r,
          disabled: a,
          readOnly: t,
          setValue: l,
          onChange: u,
          labelInValue: s
        }), p.current ? n("") : n(e);
      },
      onKeyDown: (e) => {
        v(e), m == null || m(e);
      },
      onPaste: (e) => {
        c == null || c(e), h({
          str: e.clipboardData.getData("text"),
          refTSLastSeparateTriggered: p,
          tokenSeparators: T,
          validate: d,
          value: r,
          disabled: a,
          readOnly: t,
          setValue: l,
          onChange: u,
          labelInValue: s
        });
      }
    }
  );
}
export {
  q as InputTagInput
};
