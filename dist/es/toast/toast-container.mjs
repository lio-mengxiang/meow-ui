"use client";
import { jsx as P } from "react/jsx-runtime";
import { useRef as l, useEffect as k, cloneElement as S } from "react";
import { useAnimate as g } from "../node_modules/.pnpm/framer-motion@12.38.0_react-dom@19.2.5_react@19.2.5__react@19.2.5/node_modules/framer-motion/dist/es/animation/hooks/use-animate.mjs";
import { usePresence as H } from "../node_modules/.pnpm/framer-motion@12.38.0_react-dom@19.2.5_react@19.2.5__react@19.2.5/node_modules/framer-motion/dist/es/components/AnimatePresence/use-presence.mjs";
import { useTimer as R } from "./hooks/useTimer.mjs";
import { applyStackVariants as V } from "./utils/applyStackVariants.mjs";
import { applyDefaultSlide as q } from "./utils/applyDefaultSlide.mjs";
import { motion as F } from "../node_modules/.pnpm/framer-motion@12.38.0_react-dom@19.2.5_react@19.2.5__react@19.2.5/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs";
const O = (u) => {
  const {
    component: v,
    id: A,
    stack: n = !1,
    stackIndex: e = 0,
    stackMaxVisible: m,
    stackOffset: T = 8,
    stackExpanded: o = !1,
    direction: p = "top-to-bottom"
  } = u, f = l(Promise.resolve()), d = l(!0), x = l(!0), [t, a] = g(), [i, h] = H(), { onMouseEnter: b, onMouseLeave: w, percent: M } = R(u), E = !n || e < m, r = n ? V({
    index: e,
    maxVisible: m,
    offset: T,
    expanded: o,
    direction: p
  }) : q();
  return k(() => {
    if (!n) return;
    const s = p === "top-to-bottom";
    i && t.current ? (async () => {
      const y = [
        [
          t.current,
          o ? {
            ...r.animate,
            y: s ? e * t.current.offsetHeight : -e * t.current.offsetHeight
          } : r.animate,
          {
            duration: 0.4
          }
        ]
      ];
      e === 0 && d.current && (d.current = !1, y.unshift([t.current, r.initial, { duration: 0 }])), await a(y);
    })() : !i && t.current && (async () => (await a(t.current, r.exit, { duration: 0.1 }), h()))();
  }, [i, t.current, n, o, e]), k(() => {
    if (!n) {
      if (i && t.current) {
        const s = async () => {
          const c = [
            [
              t.current,
              o && n ? { ...r.animate, y: e * t.current.offsetHeight } : r.animate,
              {
                duration: 0.4
              }
            ]
          ];
          e === 0 && x.current && (x.current = !1, c.unshift([t.current, r.initial, { duration: 0 }])), await a(c);
        };
        f.current.then(() => {
          s();
        });
      } else if (!i && t.current) {
        const s = async () => {
          await a(t.current, r.exit, { duration: 0.1 }), h();
        };
        f.current = f.current.then(() => s());
      }
    }
  }, [i, t.current, n, o, e]), !E && !o ? null : /* @__PURE__ */ P(
    F.div,
    {
      ref: t,
      layout: !0,
      onMouseEnter: b,
      onMouseLeave: w,
      style: {
        position: n ? "absolute" : "relative",
        top: 0,
        // left: 0,
        // right: 0,
        zIndex: n ? m - e : "auto"
      },
      children: S(v, {
        toastPercent: M,
        closeToast: () => {
          u.store.remove(A);
        }
      })
    }
  );
};
export {
  O as ToastContainer
};
