import { getId as n } from "./utils/getId.mjs";
import { getToastId as a } from "./utils/getToastId.mjs";
import { findToast as E } from "./utils/findToast.mjs";
function T({ maxCount: i = 6 } = {}) {
  let u = [];
  const l = /* @__PURE__ */ new Set(), r = (t) => {
    u = t(u), l.forEach((d) => d());
  };
  return {
    getState: () => u,
    subscribe: (t) => (l.add(t), () => {
      r(() => []), l.delete(t);
    }),
    add: (t) => {
      const d = n(t);
      return r((f) => {
        if (t != null && t.id && a(f, t.id))
          return f;
        const e = [{ ...t, id: d }, ...f ?? []];
        return i > 0 && e.length > i ? e.slice(0, i) : e;
      }), t != null && t.id ? t == null ? void 0 : t.id : d;
    },
    update: (t, d) => {
      t && r((f) => {
        const e = [...f], { index: s } = E(e, t);
        return s !== -1 && (e[s] = {
          ...e[s],
          ...d
        }), e;
      });
    },
    clearAll: () => {
      r(() => []);
    },
    remove: (t) => {
      r((d) => a(d, t) ? d.filter((e) => e.id !== t) : d);
    },
    maxCount: i
  };
}
export {
  T as createToastStore
};
