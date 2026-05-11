"use client";
import { jsx as o, jsxs as N } from "react/jsx-runtime";
import { useRef as p, useEffect as R, cloneElement as x } from "react";
import { duration1 as T, maskAnimation as b, duration2 as j, modalAnimation as w } from "../constants.mjs";
import { useFocusTrap as C } from "../../hooks/use-focus-tarp.mjs";
import { useOverflowHidden as I } from "../hooks/useOverflowHidden.mjs";
import { Portal as M } from "../../portal/portal.mjs";
import { motion as h } from "../../node_modules/.pnpm/framer-motion@12.38.0_react-dom@19.2.5_react@19.2.5__react@19.2.5/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs";
function z(k) {
  const {
    mask: e = () => !0,
    focusLock: s = !0,
    attach: m,
    afterClose: n,
    afterOpen: a,
    content: l,
    onCancel: i,
    maskCls: v,
    maskStyle: y,
    containerClassName: g,
    index: c,
    initialFocusEl: r,
    contentProps: u,
    animation: E
  } = k, d = p(null), f = p(null);
  C(f, s), I(m, e(c));
  const P = () => {
    e && setTimeout(() => {
      i == null || i();
    }, 100);
  }, A = (t) => {
    t.key === "Escape" && (t.stopPropagation(), i == null || i());
  };
  return R(() => {
    setTimeout(() => {
      var t;
      (t = d.current) == null || t.focus({ preventScroll: !0 }), r == null || r();
    }, 0);
  }, []), /* @__PURE__ */ o(M, { attach: m, children: /* @__PURE__ */ N("div", { tabIndex: -1, ref: d, onKeyDown: A, children: [
    e(c) ? /* @__PURE__ */ o(
      h.div,
      {
        className: v,
        style: y,
        animate: "animate",
        exit: "exit",
        variants: b,
        initial: "initial",
        transition: T,
        onClick: P
      }
    ) : null,
    /* @__PURE__ */ o("div", { className: g, children: /* @__PURE__ */ o(
      h.div,
      {
        onClick: (t) => {
          t.stopPropagation();
        },
        tabIndex: -1,
        role: "dialog",
        variants: E || w,
        animate: "animate",
        transition: j,
        exit: "exit",
        initial: "initial",
        onAnimationComplete: (t) => {
          t === "animate" && (a == null || a()), t === "exit" && (n == null || n());
        },
        style: { height: "100%" },
        children: s ? /* @__PURE__ */ o("div", { ref: f, style: { height: "100%" }, children: x(l, u) }) : x(l, u)
      }
    ) })
  ] }) });
}
export {
  z as Modal
};
