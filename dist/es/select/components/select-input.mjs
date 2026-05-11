"use client";
import { jsx as e } from "react/jsx-runtime";
import { useSelectInnerContext as p } from "../inner-context.mjs";
import { SelectMultiRoot as r } from "../../select-input/select-multi-root.mjs";
import { SelectSingleInput as l } from "../../select-input/select-single-input.mjs";
const S = ({ className: t, children: o }) => {
  const { isMultipleMode: i, popupVisible: n } = p();
  return i ? /* @__PURE__ */ e(r, { className: t, dataVisible: n, children: o }) : /* @__PURE__ */ e(l, { className: t });
};
export {
  S as SelectInputComponent
};
