"use client";
import { jsx as c } from "react/jsx-runtime";
import { InputTag as l } from "../input-tag/index.mjs";
import { useSelectInnerContext as i } from "./inner-context.mjs";
import { useInputInnerTagContext as I } from "../input-tag/inner-context.mjs";
const y = ({ className: o }) => {
  const { inputEventHandlers: n, placeholder: e, mergedFocused: t, canFocusInput: u, isEmptyValue: r } = i(), { disableInput: s } = I(), p = {
    onPaste: n.onPaste,
    onKeyDown: n.onKeyDown,
    onFocus: n.onFocus,
    onBlur: n.onBlur,
    onInputChange: n.onChange
  }, a = !!(t && u || r);
  return /* @__PURE__ */ c(
    l.Input,
    {
      placeholder: e,
      ...p,
      className: o,
      style: {
        pointerEvents: s ? "none" : "auto",
        outline: "none",
        backgroundColor: "transparent",
        ...a ? {} : { position: "absolute", opacity: 0, zIndex: -1 }
      }
    }
  );
};
export {
  y as SelectMultiInput
};
