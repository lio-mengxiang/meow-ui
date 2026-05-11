"use client";
import { useContext as p, useRef as a, useCallback as F, useState as d, useEffect as x } from "react";
import { FormContext as C } from "../context.mjs";
import { warn as I } from "../../utils/warning.mjs";
import { isEqual as R } from "../../node_modules/.pnpm/es-toolkit@1.46.0/node_modules/es-toolkit/dist/predicate/isEqual.mjs";
const k = (u, i) => {
  const l = p(C), o = i || l.store, c = a(u);
  c.current = u;
  const r = F(() => {
    const t = c.current, e = o.getFieldsState([t]);
    return e == null ? void 0 : e[t];
  }, [o]), [f, S] = d(r), m = a(f);
  return x(() => {
    if (!o) {
      I(!0, "formInstance is not available");
      return;
    }
    const { registerStateWatcher: t } = o.getInnerMethods(!0), e = () => {
      const s = r();
      R(m.current, s) || (S(s), m.current = s);
    };
    e();
    const n = t == null ? void 0 : t(e);
    return () => {
      n == null || n();
    };
  }, [o, r]), f;
};
export {
  k as useFormState
};
