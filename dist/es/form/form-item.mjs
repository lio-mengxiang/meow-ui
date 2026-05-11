"use client";
import { jsx as u } from "react/jsx-runtime";
import D, { useContext as S, useState as F, useRef as B, useEffect as G, useMemo as H, createElement as E, cloneElement as P } from "react";
import { FormContext as k, FormItemContext as j, FormListContext as J, FormFieldContext as Q } from "./context.mjs";
import m from "./control.mjs";
import { formatValidateMsg as X } from "./utils.mjs";
import { isObject as f, isFunction as Y, isArray as Z, isUndefined as M } from "../utils/is.mjs";
const c = {
  error: "error",
  success: "success",
  warning: "warning",
  validating: "validating"
}, se = (r = {
  trigger: "onChange",
  triggerPropName: "value"
}) => {
  const d = S(k), h = S(j), l = S(J), [g, w] = F(null), [v, x] = F(null), [b, y] = F(null), I = B(!1), V = (s, e = {}) => {
    I.current || (w((t) => {
      const n = { ...t || {} };
      return e.errors ? n[s] = e.errors : delete n[s], n;
    }), x((t) => {
      var o;
      const n = { ...t || {} };
      return (o = e.warnings) != null && o.length ? n[s] = e.warnings : delete n[s], n;
    }), y((t) => {
      const n = { ...t || {} };
      return e.validateStatus ? n[s] = e.validateStatus : delete n[s], n;
    }));
  }, _ = f(r.noStyle) && r.noStyle.showErrorTip && h.updateFormItem ? h.updateFormItem : V;
  G(() => (I.current = !1, () => {
    I.current = !0, w(null), x(null), y(null);
  }), []);
  const { errorInfo: A, warningInfo: O, itemStatus: T } = H(() => {
    const s = g ? Object.values(g) : [], e = v ? Object.values(v).reduce(
      (n, o) => n.concat(o),
      []
    ) : [];
    let t;
    if (r.validateStatus)
      t = r.validateStatus;
    else {
      const n = b ? Object.values(b) : [];
      n.includes("error") ? t = c.error : n.includes("validating") ? t = c.validating : n.includes("warning") ? t = c.warning : n.includes("success") ? t = c.success : s.length ? t = c.error : e.length && (t = c.warning);
    }
    return { errorInfo: s, warningInfo: e, itemStatus: t };
  }, [g, v, r.validateStatus, b]), K = {
    field: r.field,
    errors: A,
    warnings: O,
    validateStatus: T
    // help: props.help,
    // hasFeedback: props.hasFeedback,
  }, R = {
    ...d,
    validateMessages: d.validateMessages && X(d.validateMessages, {
      label: r.label
    }),
    updateFormItem: _,
    disabled: "disabled" in r ? r.disabled : d.disabled
  }, U = () => {
    var n, o;
    const { field: s, children: e } = r, t = "disabled" in r ? r.disabled : d.disabled;
    if (Y(e)) {
      const a = s ? ((n = l == null ? void 0 : l.getItemKey) == null ? void 0 : n.call(l, s)) || s : void 0;
      return /* @__PURE__ */ E(
        m,
        {
          disabled: t,
          ...r,
          key: a,
          ...a ? { key: a, _key: a } : {}
        },
        (...i) => e(
          ...i
        )
      );
    }
    if (Z(e)) {
      const a = D.Children.map(e, (i, $) => {
        const C = f(i) && i.key || $, q = f(i) && "disabled" in i.props, z = !M(t) && !q ? { key: C, disabled: t } : { key: C };
        return f(i) ? P(i, z) : i;
      });
      return /* @__PURE__ */ u(m, { ...r, field: void 0, children: a });
    }
    if (D.Children.count(e) === 1) {
      if (s) {
        const a = ((o = l == null ? void 0 : l.getItemKey) == null ? void 0 : o.call(l, s)) || s;
        return /* @__PURE__ */ E(m, { disabled: t, ...r, key: a, _key: a }, e);
      }
      if (f(e)) {
        const i = !("disabled" in e.props) && !M(t) ? { disabled: t } : null;
        return /* @__PURE__ */ u(m, { ...r, field: void 0, children: i ? P(e, i) : e });
      }
    }
    return e;
  }, W = j, N = {
    ...d
  };
  return /* @__PURE__ */ u(k.Provider, { value: N, children: /* @__PURE__ */ u(W.Provider, { value: R, children: /* @__PURE__ */ u(Q.Provider, { value: K, children: U() }) }) });
};
export {
  se as FormItem,
  c as VALIDATE_STATUS
};
