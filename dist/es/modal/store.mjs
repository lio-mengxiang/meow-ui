import { getId as d } from "./utils/getId.mjs";
import { findIndexById as x } from "./utils/findIndexById.mjs";
import { findById as I } from "./utils/findById.mjs";
function B() {
  let c = [];
  const u = /* @__PURE__ */ new Set(), f = (t) => {
    c = t(c), u.forEach((e) => e());
  };
  return {
    getState: () => c,
    subscribe: (t) => (u.add(t), () => {
      f(() => []), u.delete(t);
    }),
    add: (t) => {
      const e = d(t);
      return f((n) => t != null && t.id && I(n, t.id) ? n : [...n, { ...t, id: e }]), t != null && t.id ? t == null ? void 0 : t.id : e;
    },
    remove: (t) => {
      f((e) => x(e, t) === -1 ? e : e.filter((i) => i.id !== t));
    },
    update: (t, e) => {
      t && f((n) => {
        const i = [...n], r = x(n, t);
        return r !== -1 && (i[r] = {
          ...i[r],
          ...e
        }), i;
      });
    },
    clearAll: () => {
      f(() => []);
    }
  };
}
export {
  B as createModalStore
};
