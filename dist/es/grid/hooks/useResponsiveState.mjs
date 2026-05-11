import { useRef as p, useState as b, useEffect as x, useMemo as l } from "react";
import i, { responsiveArray as c } from "../utils/responsive-observe.mjs";
import { isObject as k } from "../../utils/is.mjs";
function f(e) {
  return k(e);
}
const h = (e, s) => {
  const n = p(null), [u, m] = b({
    xs: !0,
    sm: !0,
    md: !0,
    lg: !0,
    xl: !0,
    xxl: !0,
    xxxl: !0
  });
  return x(() => (n.current = i.subscribe((r) => {
    f(e) && m(r);
  }), () => {
    i.unsubscribe(n.current);
  }), []), l(() => {
    let r = s;
    if (f(e))
      for (let t = 0; t < c.length; t++) {
        const o = c[t];
        if (u[o]) {
          r = e[o] || s;
          break;
        }
      }
    else
      r = e;
    return r;
  }, [u, e, s]);
};
export {
  h as useResponsiveState
};
