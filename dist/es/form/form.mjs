"use client";
import { jsx as g } from "react/jsx-runtime";
import { useContext as T, useRef as V, useEffect as E, useImperativeHandle as $ } from "react";
import y from "../node_modules/.pnpm/scroll-into-view-if-needed@3.1.0/node_modules/scroll-into-view-if-needed/dist/index.mjs";
import { FormProviderContext as M, FormContext as j } from "./context.mjs";
import { useForm as k } from "./useForm.mjs";
import { ID_SUFFIX as v } from "./utils.mjs";
import { useCreate as O } from "../hooks/use-create.mjs";
import { isObject as q } from "../utils/is.mjs";
import { merge as w } from "../node_modules/.pnpm/es-toolkit@1.46.0/node_modules/es-toolkit/dist/compat/object/merge.mjs";
import { omit as x } from "../utils/omit.mjs";
function u(a, m) {
  const l = m.replace(/[\[\.]/g, "_").replace(/\]/g, "");
  return a ? `${a}-${l}` : `${l}`;
}
const D = {
  validateTrigger: "onChange"
}, K = (a) => {
  const { ref: m, ...l } = a, n = T(M), d = V(null), [s] = k(
    l.form
  ), e = {
    ...D,
    ...l
  }, {
    id: F,
    className: p,
    validateTrigger: b,
    validateMessages: h,
    disabled: S,
    ...C
  } = e, f = s.getInnerMethods(!0);
  O(() => {
    f.innerSetInitialValues(e.initialValues);
  }), E(() => {
    var t;
    return (t = n.register) == null ? void 0 : t.call(n, e.id, s);
  }, [e.id, s, n.register]), $(m, () => s), s.scrollToField = (r, t) => {
    const o = d.current, i = e.id;
    if (!o)
      return;
    let c = o.querySelector(
      `#${u(i, r)}`
    );
    c || (c = o.querySelector(
      `#${u(i, r)}${v}`
    )), c && y(c, {
      behavior: "smooth",
      block: "nearest",
      scrollMode: "if-needed",
      ...t
    });
  }, f.innerSetCallbacks({
    onValuesChange: (r, t) => {
      var o, i;
      (o = e.onValuesChange) == null || o.call(e, r, t), (i = n.onFormValuesChange) == null || i.call(n, e.id, r);
    },
    onChange: e.onChange,
    onValidateFail: (r, t) => {
      if (!(t != null && t.noScrollToFirstError) && e.scrollToFirstError) {
        const o = q(e.scrollToFirstError) ? e.scrollToFirstError : {};
        s.scrollToField(
          Object.keys(r)[0],
          o
        );
      }
    },
    onSubmitFailed: e.onSubmitFailed,
    onSubmit: (r) => {
      var o, i;
      const t = (o = e.onSubmit) == null ? void 0 : o.call(e, r);
      return (i = n.onFormSubmit) == null || i.call(n, e.id, r), t;
    }
  });
  const I = {
    store: s,
    disabled: S,
    validateTrigger: b,
    validateMessages: w({}, h),
    getFormElementId: (r) => u(F, r)
  };
  return /* @__PURE__ */ g(j.Provider, { value: I, children: /* @__PURE__ */ g(
    "form",
    {
      ref: d,
      ...x(C, [
        "form",
        "size",
        "initialValues",
        "onValuesChange",
        "onChange",
        "wrapperProps",
        "scrollToFirstError",
        "onSubmit",
        "onSubmitFailed"
      ]),
      className: p,
      style: e.style,
      onSubmit: (r) => {
        r.preventDefault(), r.stopPropagation(), s.submit();
      },
      id: F,
      children: e.children
    }
  ) });
};
export {
  K as Form
};
