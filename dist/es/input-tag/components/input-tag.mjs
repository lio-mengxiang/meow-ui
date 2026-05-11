"use client";
import { jsxs as l, jsx as C, Fragment as s } from "react/jsx-runtime";
import { useMemo as u } from "react";
import { useInputInnerTagContext as j } from "../inner-context.mjs";
import { mergedRenderTag as y } from "../utils/mergedRenderTag.mjs";
function k(a) {
  const { value: r, setValue: c, readOnly: m, disabled: d, onRemove: p, labelInValue: g, maxTagCount: n, onChange: f } = j(), {
    renderTag: b = ({ label: e, closable: o, onClose: T }, v) => /* @__PURE__ */ l("span", { children: [
      e,
      " ",
      o && /* @__PURE__ */ C("span", { onClick: T, children: "×" })
    ] }, v)
  } = a, t = u(() => typeof n == "object" ? n.count : n, [n]), { visibleList: h, hiddenList: i } = u(() => {
    let e = r, o = [];
    return typeof t == "number" && t >= 0 && t < r.length && (e = r.slice(0, t), o = r.slice(t)), { visibleList: e, hiddenList: o };
  }, [r, t]), x = (e) => typeof n == "object" && n.render ? n.render(e) : /* @__PURE__ */ l(s, { children: [
    "+",
    e.length
  ] });
  return /* @__PURE__ */ l(s, { children: [
    h.map((e, o) => y({
      readOnly: m,
      item: e,
      disabled: d,
      index: o,
      renderTag: b,
      value: r,
      onRemove: p,
      setValue: c,
      onChange: f,
      labelInValue: g
    })),
    (i == null ? void 0 : i.length) > 0 && x(i)
  ] });
}
export {
  k as InputTag
};
