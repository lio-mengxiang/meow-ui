"use client";
import { useState as p, useRef as c, useEffect as d } from "react";
import { isUndefined as l } from "../../utils/is.mjs";
import { limitPageRange as N } from "../utils/limitPageRange.mjs";
function J(s, a) {
  const { showCurrent: e, allPages: m, current: n, onPageNumberChange: i } = s, [t, r] = p(a), f = c({});
  return d(() => {
    e && r(n);
  }, [e, n]), {
    inputText: t,
    inputRef: f,
    handleChange: (u) => {
      const o = parseInt(u, 10);
      r(Number.isNaN(o) ? void 0 : o);
    },
    handleJump: () => {
      if (l(t))
        return;
      if (t === n && !e) {
        r(void 0);
        return;
      }
      const u = N(Number.isNaN(Number(t)) ? n : Number(t), m);
      r(e ? u : void 0), i == null || i(u);
    },
    showCurrent: e
  };
}
export {
  J as useJumperStore
};
