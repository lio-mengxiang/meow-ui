import { useState as c, useEffect as f } from "react";
function P(l) {
  const [o, g] = c(0), [p, i] = c(!1), [d, v] = c(0), { id: w, duration: e, store: s, stackExpanded: M, showProgress: T } = l, r = M || p, m = e > 0 && T;
  return f(() => {
    if (!r && e > 0) {
      if (e == null) return null;
      const a = Date.now() - o, t = setTimeout(
        () => {
          var n;
          (n = s.remove) == null || n.call(s, w);
        },
        e * 1e3 - o
      );
      return () => {
        clearTimeout(t), g(Date.now() - a);
      };
    }
  }, [e, r]), f(() => {
    if (!r && m) {
      const a = performance.now();
      let t;
      const n = () => {
        cancelAnimationFrame(t), t = requestAnimationFrame((h) => {
          const E = h + o - a, u = Math.min(E / (e * 1e3), 1);
          v(u * 100), u < 1 && n();
        });
      };
      return n(), () => {
        cancelAnimationFrame(t);
      };
    }
  }, [e, o, r, m]), {
    onMouseEnter: () => {
      i(!0);
    },
    onMouseLeave: () => {
      i(!1);
    },
    percent: d
  };
}
export {
  P as useTimer
};
