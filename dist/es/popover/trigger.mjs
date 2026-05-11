"use client";
import { jsx as c, Fragment as f } from "react/jsx-runtime";
import { useContext as g, useRef as R } from "react";
import { PopupContext as d } from "./root-context.mjs";
import { useResizeObserver as l } from "../hooks/use-resize-observer.mjs";
import { getRefDom as x } from "./utils/getRefDom.mjs";
const T = (i) => {
  const { children: n } = i, { getTriggerNode: s, triggerRef: m, popperRef: p, visible: r, isAnimated: u } = g(d), t = R(r);
  return t.current = r, l(x(m), () => {
    var e, o;
    !t.current || !u.current || (o = (e = p.current) == null ? void 0 : e.update) == null || o.call(e);
  }), /* @__PURE__ */ c(f, { children: s(n) });
};
export {
  T as Trigger
};
