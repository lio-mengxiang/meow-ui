"use client";
import { useRef as y, useEffect as F } from "react";
const p = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), area[href], form, audio[controls], video[controls], [tabindex="0"]', v = "fist", T = "none", L = (o, u, E = {}) => {
  const { initialFocus: e = T, tabbableElements: i = "" } = E, s = y(null);
  F(() => {
    var a;
    if (u && o.current) {
      const r = o.current;
      s.current = document.activeElement, (a = s.current) == null || a.blur();
      const n = r.querySelectorAll(
        p + i
      ), c = n.length;
      if (c === 0) return;
      const l = n[0], f = n[c - 1];
      e === v ? l.focus() : typeof e == "number" ? (e < 0 && console.error(
        `initialFocus cannot be a negative number: you entered ${e}`
      ), e >= c && console.error(
        `initialFocus cannot be greater than or equal to the total number of focusable elements within the target: you entered ${e}`
      ), n[e].focus()) : e === "none" || console.error(
        `initialFocus must be either the values 'first', 'none', or a number. You specified initialFocus as ${typeof e}`
      );
      const m = (t) => {
        if (t.key === "Tab") {
          const d = document.activeElement, b = (h) => (h.focus(), t.preventDefault());
          !t.shiftKey && d === f && b(l), t.shiftKey && d === l && b(f);
        }
      };
      return r.addEventListener("keydown", m), () => {
        var t;
        (t = s.current) == null || t.focus(), r.removeEventListener("keydown", m);
      };
    }
  }, [o.current, u, e, i]);
};
export {
  L as useFocusTrap
};
