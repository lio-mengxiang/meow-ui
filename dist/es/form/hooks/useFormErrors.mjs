import { useState as o, useEffect as E } from "react";
const F = (e) => {
  const [u, i] = o(() => e == null ? void 0 : e.getFieldsError());
  return E(() => {
    var s, n;
    if (!e) return;
    const t = (n = (s = e.getInnerMethods) == null ? void 0 : s.call(e, !0)) == null ? void 0 : n.registerStateWatcher;
    if (typeof t == "function") {
      const r = t(() => {
        const c = e.getFieldsError();
        i(c);
      });
      return () => {
        r == null || r();
      };
    }
  }, [e]), u;
};
export {
  F as useFormErrors
};
