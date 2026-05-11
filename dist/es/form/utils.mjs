import { Schema as y } from "../node_modules/.pnpm/b-validate@1.5.3/node_modules/b-validate/es/index.mjs";
import d from "react";
import { cloneDeepWith as f } from "../node_modules/.pnpm/es-toolkit@1.46.0/node_modules/es-toolkit/dist/compat/object/cloneDeepWith.mjs";
import { set as v } from "../node_modules/.pnpm/es-toolkit@1.46.0/node_modules/es-toolkit/dist/compat/object/set.mjs";
import { get as l } from "../node_modules/.pnpm/es-toolkit@1.46.0/node_modules/es-toolkit/dist/compat/object/get.mjs";
import { flatten as L } from "../node_modules/.pnpm/es-toolkit@1.46.0/node_modules/es-toolkit/dist/compat/array/flatten.mjs";
import { isObject as p, isArray as g, isFunction as S } from "../utils/is.mjs";
import { setWith as k } from "../node_modules/.pnpm/es-toolkit@1.46.0/node_modules/es-toolkit/dist/compat/object/setWith.mjs";
import { has as w } from "../node_modules/.pnpm/es-toolkit@1.46.0/node_modules/es-toolkit/dist/compat/object/has.mjs";
function E(e) {
  return f(e, (t) => {
    if (!p(t) && !g(t))
      return t;
  });
}
const M = (e, t) => f(e, (r) => {
  if (S(r))
    return (s) => r(s, t);
});
function N(e, t, r) {
  const n = typeof t == "string" && /^\[[^'"`]/.test(t) ? [t] : t;
  return v(e, n, E(r)), e;
}
function W(e, t, r) {
  const n = typeof t == "string" && /^\[[^'"`]/.test(t) ? [t] : t;
  return l(e, n, r);
}
function b(e, t = "") {
  const r = /* @__PURE__ */ new Set(), s = (n, a = "") => n ? r.has(n) ? [] : (r.add(n), L(
    Object.keys(n).map((i) => (p(n[i]) || g(n[i])) && Object.keys(n[i]).length && !d.isValidElement(n[i]) ? s(n[i], `${a + i}.`) : a + i)
  )) : [];
  return s(e, t);
}
function q(e) {
  var t;
  return ((t = e == null ? void 0 : e.constructor) == null ? void 0 : t.name) === "SyntheticEvent" || (e == null ? void 0 : e.nativeEvent) instanceof Event;
}
async function x(e, t, r, s) {
  const n = [...r || []], a = [];
  for (const i of n) {
    if (!i) continue;
    const o = { ...i };
    if (!o.type && !o.validator) {
      const u = typeof t == "number", m = o.min !== void 0 || o.max !== void 0 || o.equal !== void 0 || o.positive === !0 || o.negative === !0;
      o.type = u || m ? "number" : "string";
    }
    const h = new y({ [e]: [o] }, {
      ignoreEmptyString: !0,
      validateMessages: s
    }), c = await new Promise((u) => {
      h.validate({ [e]: t }, (m) => u(m));
    });
    if (c)
      if (i.validateLevel === "warning")
        a.push(c[e].message);
      else
        return { error: c, warning: a };
  }
  return { error: null, warning: a };
}
function A(e, t) {
  const r = k({}, e, void 0, Object);
  return t.some((s) => w(r, s));
}
const G = "_input";
export {
  G as ID_SUFFIX,
  E as cloneDeep,
  M as formatValidateMsg,
  W as get,
  A as isFieldMatch,
  q as isSyntheticEvent,
  b as iterativelyGetKeys,
  x as schemaValidate,
  N as set
};
