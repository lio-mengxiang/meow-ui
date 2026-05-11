"use client";
import { jsxs as W, Fragment as k, jsx as i } from "react/jsx-runtime";
import { useImperativeHandle as p } from "react";
import { useMergeValue as H } from "../hooks/use-merge-value.mjs";
import { formatValue as h } from "./utils/formatValue.mjs";
import { useInputElementStore as K } from "./store/useInputElementStore.mjs";
import { useResizeObserver as L } from "../hooks/use-resize-observer.mjs";
import { fillNBSP as N } from "../utils/fillNBSP.mjs";
const X = (n) => {
  const {
    allowClear: g,
    disabled: u,
    placeholder: C,
    autoFitWidth: m,
    onClear: v,
    readOnly: o,
    onKeyDown: V,
    onPressEnter: b,
    maxLength: t,
    clearIcon: d,
    normalize: x,
    normalizeTrigger: y = ["onBlur"],
    defaultValue: I,
    onChange: O,
    ref: P,
    ...z
  } = n, S = t == null ? void 0 : t.length, c = t != null && t.errorOnly ? void 0 : S, [s, j] = H("", {
    defaultValue: "defaultValue" in n ? h(n.defaultValue, c) : void 0,
    value: "value" in n ? h(n.value, c) : void 0
  }), w = (e, r) => {
    var f;
    "value" in n || j(e), (f = n.onChange) == null || f.call(n, e, r);
  }, {
    inputProps: B,
    refInput: l,
    refInputMirror: a,
    handleClear: D,
    mirrorValue: E,
    inputComputeStyle: F,
    updateInputWidth: R
  } = K({
    placeholder: C,
    disabled: u,
    value: s,
    autoFitWidth: m,
    readOnly: o,
    onChange: O || w,
    onKeyDown: V,
    onPressEnter: b,
    onClear: v,
    maxLength: t,
    normalizeTrigger: y,
    normalize: x,
    defaultValue: I,
    ...z
  });
  return p(P, () => ({
    dom: l.current,
    inputDom: l.current,
    focus: () => {
      var e, r;
      (r = (e = l.current) == null ? void 0 : e.focus) == null || r.call(e);
    },
    blur: () => {
      var e, r;
      (r = (e = l.current) == null ? void 0 : e.blur) == null || r.call(e);
    }
  }), [l]), L(a == null ? void 0 : a.current, () => {
    R();
  }), /* @__PURE__ */ W(k, { children: [
    /* @__PURE__ */ i(
      "input",
      {
        "aria-disabled": u,
        "aria-readonly": o,
        ...B,
        ref: l
      }
    ),
    !o && !u && g && s && d !== void 0 ? /* @__PURE__ */ i(
      "span",
      {
        tabIndex: 0,
        onClick: (e) => {
          e.stopPropagation(), D(e);
        },
        children: d
      }
    ) : null,
    m && /* @__PURE__ */ i("span", { style: F, ref: a, children: N(E) })
  ] });
};
export {
  X as InputComponent
};
