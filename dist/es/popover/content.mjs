"use client";
import { jsx as a } from "react/jsx-runtime";
import { useContext as F, useState as U, useRef as f, useEffect as d, useCallback as q } from "react";
import { PopupContext as B } from "./root-context.mjs";
import { passive as b } from "./constants.mjs";
import { applyPopupSlide as D } from "./utils/applyPopupSlide.mjs";
import { useAnimate as G } from "../node_modules/.pnpm/framer-motion@12.38.0_react-dom@19.2.5_react@19.2.5__react@19.2.5/node_modules/framer-motion/dist/es/animation/hooks/use-animate.mjs";
import { useResizeObserver as H } from "../hooks/use-resize-observer.mjs";
import { Portal as I } from "../portal/portal.mjs";
function Z(A) {
  const { children: v, attach: L = "body", className: z, animateFn: N = D, getStyle: u, wrapperClassName: S } = A, { popperRef: h, setPopupElement: w, visible: t, getPopupProps: O, placement: E, isAnimated: l, destroyOnClose: P } = F(B), [o, y] = G(), [T, C] = U(t), g = u == null ? void 0 : u(), n = f(null), { styles: j, state: r, update: x } = h.current, c = f(null), p = f(t);
  p.current = t, d(() => {
    t && C(!0);
  }, [t]), H(c == null ? void 0 : c.current, () => {
    var e, i;
    p.current && ((i = (e = h.current) == null ? void 0 : e.update) == null || i.call(e));
  }), d(() => {
    if (!o.current) return;
    const e = N((r == null ? void 0 : r.placement) || E);
    return (async () => {
      var s, R;
      if (l.current = !1, n.current && n.current.stop(), t) {
        const m = ((s = e.animate) == null ? void 0 : s.transition) || {};
        n.current = y([
          [o.current, e.initial, { duration: 0 }],
          [o.current, e.animate, { ...m, at: "<" }]
        ]), await n.current, l.current = !0;
      } else {
        const m = ((R = e.exit) == null ? void 0 : R.transition) || {};
        n.current = y(o.current, e.exit, m), await n.current, p.current === !1 && (l.current = !0, P && C(!1));
      }
    })(), () => {
      n.current && n.current.stop();
    };
  }, [t, P, o.current]), d(() => {
    if (!r) return;
    const e = [.../* @__PURE__ */ new Set([...r.scrollParents.reference, ...r.scrollParents.popper])], i = () => x();
    return e.forEach((s) => s.addEventListener("scroll", i, b)), window.addEventListener("resize", i, b), () => {
      e.forEach((s) => s.removeEventListener("scroll", i)), window.removeEventListener("resize", i);
    };
  }, [r, x]);
  const k = q(
    (e) => {
      e && (c.current = e, w(e));
    },
    [w]
  );
  return !T || !v ? null : /* @__PURE__ */ a(I, { attach: L, children: /* @__PURE__ */ a(
    "div",
    {
      ref: k,
      style: {
        ...j.popper,
        pointerEvents: t ? "auto" : "none"
      },
      ...O(),
      className: S,
      children: /* @__PURE__ */ a("div", { ref: o, style: { willChange: "transform, opacity" }, children: /* @__PURE__ */ a("div", { "data-placement": (r == null ? void 0 : r.placement) || E, className: z, style: g, children: v }) })
    }
  ) });
}
export {
  Z as Content
};
