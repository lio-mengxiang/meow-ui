import { jsx as c } from "react/jsx-runtime";
import { forwardRef as m } from "react";
import { Icon as u } from "./icon.mjs";
const f = /* @__PURE__ */ new Set();
function y(e) {
  if (typeof document < "u" && typeof window < "u" && typeof document.createElement == "function" && typeof e == "string" && e.length && !f.has(e)) {
    const t = document.createElement("script");
    t.setAttribute("src", e), t.setAttribute("data-namespace", e), f.add(e), document.body.appendChild(t);
  }
  return m((t, d) => {
    const { type: n, ...r } = t;
    let o;
    return n && (o = /* @__PURE__ */ c("use", { xlinkHref: `#${n}` })), /* @__PURE__ */ c(u, { ...r, ref: d, children: o });
  });
}
export {
  y as createFromIconfont
};
