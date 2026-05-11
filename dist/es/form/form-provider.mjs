"use client";
import { jsx as l } from "react/jsx-runtime";
import { useRef as f, useCallback as m } from "react";
import { FormProviderContext as F } from "./context.mjs";
const h = (e) => {
  const o = f({}), u = m((r, n) => (r && (o.current[r] = n), () => {
    delete o.current[r];
  }), []), i = m(
    (r, n) => {
      var t;
      (t = e.onFormSubmit) == null || t.call(e, r, n, {
        forms: o.current
      });
    },
    [e.onFormSubmit]
  ), c = m(
    (r, n) => {
      var t;
      (t = e.onFormValuesChange) == null || t.call(e, r, n, {
        forms: o.current
      });
    },
    [e.onFormValuesChange]
  );
  return /* @__PURE__ */ l(
    F.Provider,
    {
      value: {
        onFormValuesChange: c,
        onFormSubmit: i,
        register: u
      },
      children: e.children
    }
  );
};
export {
  h as FormProviderComponent
};
