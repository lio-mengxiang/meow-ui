"use client";
import { jsx as E } from "react/jsx-runtime";
import { forwardRef as O, useRef as f, useState as T, useImperativeHandle as V } from "react";
import { PopupContext as j } from "./root-context.mjs";
import { useMergeValue as A } from "../hooks/use-merge-value.mjs";
import { useTrigger as H } from "./hooks/useTrigger.mjs";
import { usePopper as I } from "../use-popper/use-popper.mjs";
import { getRefDom as M } from "./utils/getRefDom.mjs";
const N = {
  placement: "top",
  trigger: "hover",
  strategy: "absolute",
  offsetSkidding: 0,
  offsetDistance: 0
}, L = O((p, g) => {
  const e = {
    ...N,
    ...p
  }, { trigger: m, placement: i, disabled: d, readOnly: c, offsetSkidding: v, offsetDistance: P, strategy: b, children: h, destroyOnClose: C = !0 } = e, [o, R] = A(!1, {
    value: e.visible,
    defaultValue: !1
  }), y = f(!0), D = (t, a) => {
    var l, u;
    R(t), e.visible === void 0 && o !== t && ((l = e.onVisibleChange) == null || l.call(e, t, a)), e.visible !== void 0 && e.visible !== t && ((u = e.onVisibleChange) == null || u.call(e, t, a));
  }, [s, S] = T(null), r = f(null), { getTriggerNode: k, getPopupProps: x, triggerRef: n } = H({
    disabled: d,
    readOnly: c,
    trigger: m,
    visible: o,
    setVisibleChange: D
  });
  return r.current = I(M(n), s, {
    placement: i,
    strategy: b,
    offsetSkidding: v,
    offsetDistance: P
  }), V(g, () => {
    var t;
    return {
      update: (t = r.current) == null ? void 0 : t.update
    };
  }), /* @__PURE__ */ E(
    j.Provider,
    {
      value: {
        getTriggerNode: k,
        getPopupProps: x,
        triggerRef: n,
        popperRef: r,
        setPopupElement: S,
        visible: o,
        placement: i,
        popupElement: s,
        isAnimated: y,
        destroyOnClose: C
      },
      children: h
    }
  );
});
export {
  L as Popup
};
