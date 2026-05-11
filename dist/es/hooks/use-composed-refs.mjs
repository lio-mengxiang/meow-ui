import { useCallback as n } from "react";
function e(...t) {
  return n((u) => {
    t.forEach((o) => {
      typeof o == "function" ? o(u) : o != null && (o.current = u);
    });
  }, t);
}
export {
  e as useComposedRefs
};
