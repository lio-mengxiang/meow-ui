import { jsx as i } from "react/jsx-runtime";
import { forwardRef as f } from "react";
import { Icon as m } from "./icon.mjs";
function x(o) {
  const { paths: r, iconProps: t = {}, viewBox: n = "0 0 48 48" } = o;
  return f((c, e) => /* @__PURE__ */ i(m, { ref: e, viewBox: n, ...t, ...c, children: r }));
}
export {
  x as createIcon
};
