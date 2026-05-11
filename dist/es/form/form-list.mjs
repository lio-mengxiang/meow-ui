"use client";
import { jsx as d } from "react/jsx-runtime";
import { useRef as w } from "react";
import { FormListContext as y } from "./context.mjs";
import { FormItem as M } from "./form-item.mjs";
import { isFieldMatch as S, isSyntheticEvent as G } from "./utils.mjs";
import { isFunction as P, isUndefined as j } from "../utils/is.mjs";
import { get as L } from "../node_modules/.pnpm/es-toolkit@1.46.0/node_modules/es-toolkit/dist/compat/object/get.mjs";
import { warn as R } from "../utils/warning.mjs";
const V = (n, r) => !j(n) && n >= 0 && n < r.length, A = (n) => {
  const { field: r, children: p, initialValue: $ } = n, F = w({
    id: 0,
    keys: []
  }), k = "initialValue" in n ? { initialValue: $ } : {}, o = F.current.keys;
  return /* @__PURE__ */ d(
    y.Provider,
    {
      value: {
        getItemKey: (i) => {
          if (!(i != null && i.startsWith(`${r}[`))) return i;
          const c = i.slice(r.length).match(/^\[(\d+)\](.*)/);
          if (c) {
            const l = Number(c[1]), a = o[l];
            if (a === void 0) return i;
            const g = c[2];
            return `${r}_${a}${g.replace(/\./g, "_")}`;
          }
          return i;
        }
      },
      children: /* @__PURE__ */ d(
        M,
        {
          field: r,
          ...k,
          isFormList: !0,
          rules: n.rules,
          noStyle: "noStyle" in n ? n.noStyle : !n.rules,
          shouldUpdate: (i, v, c) => {
            var l, a;
            return !!(c && !c.isInner && S(c.field, [r]) && ((l = L(i, r)) == null ? void 0 : l.length) !== ((a = L(v, r)) == null ? void 0 : a.length));
          },
          children: (i, v, { value: c, onChange: l }) => {
            const a = c || [], g = (t, e) => {
              var f;
              if (G(t)) {
                R(
                  !0,
                  "Form.List: The event object cannot be used as a parameter of the add method"
                );
                return;
              }
              const s = ((f = v.getInnerMethods(!0)) == null ? void 0 : f.innerGetFieldValue(r)) || [], h = F.current.id;
              F.current.id += 1;
              const m = s || [];
              let u = m;
              e !== void 0 && e >= 0 && e <= m.length ? (o.splice(e, 0, h), u = [
                ...m.slice(0, e),
                t,
                ...m.slice(e)
              ]) : (o.push(h), u = [...m, t]), l(u, {
                isFormList: !0,
                ignore: t === void 0
              });
            }, _ = (t) => {
              var h;
              const s = (((h = v.getInnerMethods(!0)) == null ? void 0 : h.innerGetFieldValue(r)) || []).filter((m, u) => u !== t);
              o.splice(t, 1), l([...s], { isFormList: !0 });
            }, b = (t, e) => {
              var f;
              const s = ((f = v.getInnerMethods(!0)) == null ? void 0 : f.innerGetFieldValue(r)) || [];
              if (t === e || !V(t, s) || !V(e, s))
                return;
              const h = o[t];
              o.splice(t, 1), o.splice(e, 0, h);
              const m = s[t], u = [...s];
              u.splice(t, 1), u.splice(e, 0, m), l(u, { isFormList: !0 });
            };
            return P(p) && p(
              a.map((t, e) => {
                let s = o[e];
                return s === void 0 && (s = F.current.id, o.push(s), F.current.id += 1), {
                  field: `${r}[${e}]`,
                  key: s
                };
              }),
              {
                add: g,
                remove: _,
                move: b
              }
            );
          }
        }
      )
    }
  );
};
export {
  A as FormList
};
