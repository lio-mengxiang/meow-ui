"use client";
import { useContext as c, useRef as f, useCallback as a, useEffect as S } from "react";
import { SUBMIT_STATUS as b } from "../constants.mjs";
import { FormContext as d } from "../context.mjs";
import { useForceUpdate as p } from "../../hooks/use-force-update.mjs";
import { warn as l } from "../../utils/warning.mjs";
const I = () => {
  const u = c(d), t = u.store, n = f(!1), i = p(), m = a(() => {
    var e, o;
    const { submitStatus: s } = ((o = (e = t == null ? void 0 : t.getInnerMethods(!0)) == null ? void 0 : e.innerGetStoreStatus) == null ? void 0 : o.call(e)) || {}, r = s === b.SUBMITTING;
    r !== n.current && (n.current = r, i());
  }, [t, i]);
  return S(() => {
    if (!t) {
      l(!0, "formInstance is not available");
      return;
    }
    const s = t == null ? void 0 : t.getInnerMethods(!0), r = s == null ? void 0 : s.registerFormWatcher, e = () => m();
    e();
    const o = r == null ? void 0 : r(e);
    return () => {
      o == null || o();
    };
  }, [t, m]), {
    form: t,
    disabled: u.disabled,
    isSubmitting: n.current
  };
};
export {
  I as default
};
