"use client";
import { jsx as e } from "react/jsx-runtime";
import { useSelectInnerContext as w } from "../inner-context.mjs";
import { Popover as x } from "../../popover/index.mjs";
import { SelectInputRoot as v } from "../../select-input/select-input-root.mjs";
const I = ({ id: t, style: r, className: o, placeholder: i, maxTagCount: l, children: n }) => {
  const {
    selectViewEventHandlers: p,
    refSelectView: s,
    value: c,
    inputValue: u,
    popupVisible: m,
    isNoOptionSelected: a,
    renderText: d,
    showSearch: S,
    readOnly: f,
    disabled: V,
    isMultiple: h
  } = w();
  return /* @__PURE__ */ e(x.Trigger, { children: /* @__PURE__ */ e(
    v,
    {
      id: t,
      showSearch: !!S,
      className: o,
      readOnly: f,
      disabled: V,
      placeholder: i,
      style: r,
      isMultiple: h,
      ...p,
      ref: s,
      value: c,
      inputValue: u,
      popupVisible: m,
      isEmptyValue: a,
      maxTagCount: l,
      renderText: d,
      children: n
    }
  ) });
};
export {
  I as SelectView
};
