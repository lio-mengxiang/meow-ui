"use client";
import { jsx as c } from "react/jsx-runtime";
import { forwardRef as v } from "react";
import { MenuContext as w } from "./menu-context.mjs";
import { useMergeValue as f } from "../hooks/use-merge-value.mjs";
const y = v(
  (V, p) => {
    const {
      children: m,
      defaultOpenedSubMenuValues: M,
      defaultSelectedValuePath: S,
      openedSubMenuValues: b,
      selectedValuePath: h,
      onClickSubMenu: a,
      onClickMenuItem: o,
      ...x
    } = V, [r, s] = f([], {
      defaultValue: M,
      value: b
    }), [u, i] = f([], {
      defaultValue: S,
      value: h
    }), A = ({ keyPath: e }) => {
      Array.isArray(u) && Array.isArray(e) && u.length === e.length && u.every((n, t) => n === e[t]) || i(e);
    }, C = (e, { disabled: n, value: t, keyPath: l }) => {
      if (n) return;
      const d = r.includes(t) ? r.filter((g) => g !== t) : [...r, t];
      s(d), a == null || a(t, d, l, e);
    }, O = (e, { disabled: n, value: t, keyPath: l }) => {
      n || (o == null || o(t, l, e), A({ keyPath: l }));
    };
    return /* @__PURE__ */ c(
      w.Provider,
      {
        value: {
          finalOpenedSubMenuValues: r,
          setFinalOpenedSubMenuValues: s,
          finalSelectedValuePath: u,
          setFinalSelectedValuePath: i,
          onClickSubMenuContext: C,
          onClickMenuItemContext: O
        },
        children: /* @__PURE__ */ c("div", { ref: p, ...x, children: m })
      }
    );
  }
);
export {
  y as VerticalMenuRoot
};
