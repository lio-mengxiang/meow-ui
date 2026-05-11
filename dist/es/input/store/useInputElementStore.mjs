import { useRef as g, useState as A, useEffect as P } from "react";
import { inputContentWidth as B } from "../constants.mjs";
import { useComposition as H } from "../../hooks/use-composition.mjs";
import { getStyleFromInput as R } from "../utils/getStyleFromInput.mjs";
import { isFunction as T } from "../../utils/is.mjs";
function J(i) {
  const {
    placeholder: s,
    disabled: v,
    readOnly: S,
    onKeyDown: b,
    onPressEnter: w,
    maxLength: o,
    normalizeTrigger: a,
    onClear: r,
    autoFitWidth: c,
    value: m,
    onChange: E,
    ...d
  } = i, { onBlur: u } = d, n = g(null), l = g(null), f = o != null && o.errorOnly || o == null ? void 0 : o.length, p = function(t) {
    return Array.isArray(a) && a.indexOf(t) > -1 && T(i.normalize) ? i.normalize : (e) => e;
  }, z = function(t) {
    var e;
    (e = n.current) != null && e.focus && n.current.focus(), h("", t), r == null || r(t);
  }, { compositionValue: I, triggerValueChange: h, handleCompositionStart: V, handleCompositionEnd: W, handleValueChange: D, handleKeyDown: F } = H({
    value: m,
    maxLength: f,
    onChange: E,
    onKeyDown: b,
    onPressEnter: w,
    normalizeHandler: p
  }), y = () => {
    if (l.current && n.current) {
      const t = l.current.offsetWidth;
      n.current.style.width = `${t + B}px`;
    }
  }, C = {
    ...d,
    readOnly: S,
    maxLength: f,
    disabled: v,
    placeholder: s,
    value: I || m || "",
    onKeyDown: F,
    onChange: D,
    onCompositionStart: V,
    onCompositionEnd: W,
    onBlur: (t) => {
      u == null || u(t), h(p("onBlur")(t.target.value), t);
    }
  }, K = C.value || s, [O, x] = A({
    position: "absolute",
    top: 0,
    left: 0,
    visibility: "hidden"
  });
  return P(() => {
    c && (x({ ...R(n == null ? void 0 : n.current), position: "absolute", top: 0, left: 0, visibility: "hidden" }), y());
  }, [c]), {
    inputProps: C,
    refInput: n,
    refInputMirror: l,
    handleClear: z,
    mirrorValue: K,
    inputComputeStyle: O,
    updateInputWidth: y
  };
}
export {
  J as useInputElementStore
};
