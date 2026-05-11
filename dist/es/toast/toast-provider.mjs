"use client";
import { jsx as e } from "react/jsx-runtime";
import { useState as d, useSyncExternalStore as u } from "react";
import { DIRECTION as m } from "./constants.mjs";
import { ToastContainer as l } from "./toast-container.mjs";
import { Portal as p } from "../portal/portal.mjs";
import { AnimatePresence as k } from "../node_modules/.pnpm/framer-motion@12.38.0_react-dom@19.2.5_react@19.2.5__react@19.2.5/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs";
const O = {
  direction: m.TOP_TO_BOTTOM,
  duration: 3,
  stack: !1,
  stackOffset: 8
};
function E(r) {
  const t = { ...O, ...r }, [a, o] = d(!1), n = u(t.store.subscribe, t.store.getState, t.store.getState), i = () => {
    t.stack && o(!0);
  }, c = () => {
    t.stack && o(!1);
  };
  return /* @__PURE__ */ e(p, { attach: t.attach, children: /* @__PURE__ */ e("div", { ...t.containerProps, onMouseEnter: i, onMouseLeave: c, children: /* @__PURE__ */ e(k, { children: n.map((s, f) => /* @__PURE__ */ e(
    l,
    {
      duration: t.duration,
      ...s,
      store: t.store,
      stack: t.stack,
      direction: t.direction,
      stackIndex: f,
      stackMaxVisible: t.store.maxCount,
      stackOffset: t.stackOffset,
      stackExpanded: a
    },
    s.id
  )) }) }) });
}
export {
  E as ToastProvider
};
