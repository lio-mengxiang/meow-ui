"use client";
import { useContext as x, useCallback as C, useState as v, useRef as f, useEffect as R } from "react";
import { FormContext as b } from "../context.mjs";
import { isString as p } from "../../utils/is.mjs";
import { get as V } from "../../node_modules/.pnpm/es-toolkit@1.46.0/node_modules/es-toolkit/dist/compat/object/get.mjs";
import { warn as w } from "../../utils/warning.mjs";
import { isEqual as y } from "../../node_modules/.pnpm/es-toolkit@1.46.0/node_modules/es-toolkit/dist/predicate/isEqual.mjs";
const I = (r, g) => {
  const F = x(b), n = C(
    (t) => Array.isArray(t) ? t : [t],
    []
  ), e = g || F.store, [a, d] = v(() => {
    const t = e == null ? void 0 : e.getFieldsValue(n(r));
    return p(r) ? V(t, r) : t;
  }), i = f(r);
  i.current = r;
  const c = f(a);
  return R(() => {
    if (!e) {
      w(!0, "formInstance is not available");
      return;
    }
    const { registerWatcher: t } = e.getInnerMethods(!0), l = () => {
      const u = i.current, m = e.getFieldsValue(
        n(u)
      );
      let o = m;
      p(u) && (o = V(m, u)), y(c.current, o) || (d(o), c.current = o);
    };
    l();
    const s = t == null ? void 0 : t(l);
    return () => {
      s == null || s();
    };
  }, [e, n]), a;
};
export {
  I as useWatch
};
