"use client";
import { jsx as y } from "react/jsx-runtime";
import { forwardRef as J, useRef as C, useState as I, useEffect as Q, useImperativeHandle as U } from "react";
import { Enter as X } from "../utils/keycode.mjs";
import { SelectInputInnerContext as Y } from "./inner-context.mjs";
const a = {
  SEARCHING: 1,
  NONE: 2
}, oe = J((x, w) => {
  const {
    id: R,
    style: F,
    className: P,
    inputValue: T,
    value: D,
    popupVisible: r,
    isEmptyValue: H,
    renderText: M,
    onRemoveCheckedItem: O,
    onChangeInputValue: c,
    onPaste: k,
    onFocus: l,
    onBlur: i,
    isMultiple: A,
    placeholder: G,
    showSearch: v,
    readOnly: K,
    disabled: n,
    maxTagCount: V,
    renderTag: j,
    onClick: d,
    onKeyDown: f,
    onMouseEnter: B,
    onMouseLeave: L,
    children: W
  } = x, p = C(null), s = C(null), [h, b] = I(!1), [q, g] = I(a.NONE), S = v, t = S || A, E = h || r, m = (e) => {
    const o = t ? p.current : s.current;
    o && (e === "focus" ? o.focus() : o.blur());
  }, u = (e, o) => {
    t && o.target === s.current || (e === "focus" ? (b(!0), l == null || l(o)) : (b(!1), i == null || i(o)));
  }, N = (e) => {
    if (t && e.currentTarget === s.current)
      return;
    (e.keyCode || e.which) === X.code && e.preventDefault(), f == null || f(e);
  };
  Q(() => {
    m(r ? "focus" : "blur"), t && g(r ? a.SEARCHING : a.NONE);
  }, [r]), U(w, () => ({
    dom: s.current,
    getRootDOMNode: () => s.current,
    focus: m.bind(null, "focus"),
    blur: m.bind(null, "blur")
  }));
  const z = {
    onPaste: k,
    onKeyDown: N,
    onFocus: (e) => {
      e.stopPropagation(), u("focus", e);
    },
    onBlur: (e) => {
      e.stopPropagation(), u("blur", e);
    },
    onChange: (e, o) => {
      g(a.SEARCHING), c == null || c(e, o);
    }
  };
  return /* @__PURE__ */ y(
    Y.Provider,
    {
      value: {
        inputValue: T,
        isEmptyValue: H,
        onRemoveCheckedItem: O,
        placeholder: G,
        readOnly: K,
        disabled: n,
        maxTagCount: V,
        renderTag: j,
        searchStatus: q,
        mergedFocused: E,
        canFocusInput: t,
        inputEventHandlers: z,
        refInput: p,
        showSearch: S,
        focused: h,
        renderText: M,
        value: D,
        popupVisible: r
      },
      children: /* @__PURE__ */ y(
        "div",
        {
          role: "combobox",
          "aria-haspopup": "listbox",
          "aria-autocomplete": "list",
          "aria-expanded": !!r,
          "aria-disabled": !!n,
          onClick: (e) => {
            r && t && e.stopPropagation(), d == null || d(e);
          },
          onMouseEnter: B,
          onMouseLeave: L,
          onMouseDown: (e) => {
            e == null || e.stopPropagation();
          },
          ref: s,
          tabIndex: n ? -1 : 0,
          id: R,
          style: F,
          onKeyDown: N,
          onFocus: (e) => {
            var o;
            n || (t ? (o = p.current) == null || o.focus() : u("focus", e));
          },
          onBlur: (e) => u("blur", e),
          className: P,
          "data-visible": !!r,
          "data-focused": !!E,
          children: W
        }
      )
    }
  );
});
export {
  a as SearchStatusEnum,
  oe as SelectInputRoot
};
