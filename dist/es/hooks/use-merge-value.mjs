"use client";
import { useRef as l, useState as o, useEffect as c } from "react";
import { usePrevious as m } from "./use-previous.mjs";
import { isUndefined as u } from "../utils/is.mjs";
function R(i, t) {
  const { defaultValue: r, value: e } = t || {}, n = l(!0), a = m(t == null ? void 0 : t.value), [f, s] = o(
    u(e) ? u(r) ? i : r : e
  );
  return c(() => {
    if (n.current) {
      n.current = !1;
      return;
    }
    e === void 0 && a !== e && s(e);
  }, [e, a]), [u(e) ? f : e, s, f];
}
export {
  R as useMergeValue
};
