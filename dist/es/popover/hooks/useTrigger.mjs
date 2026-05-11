import { jsx as L } from "react/jsx-runtime";
import { useRef as k, useEffect as g, isValidElement as x, cloneElement as P } from "react";
import { ESC_KEY as h, NO_DELAY as f, DELAY as w } from "../constants.mjs";
import { getRefDom as A } from "../utils/getRefDom.mjs";
import { callFuncWithDelay as a } from "../utils/callFuncWithDelay.mjs";
import { mergeRefs as R } from "../../hooks/use-merge-refs.mjs";
function j({ disabled: y, readOnly: T, trigger: c, visible: p, setVisibleChange: l }) {
  const s = k(!1), i = k(0), u = k(null), d = k(null), v = !y && !T;
  g(() => {
    if (!v || c === "hover") return;
    const n = (t) => {
      var m, e;
      (e = (m = A(d)) == null ? void 0 : m.contains) != null && e.call(m, t.target) || s.current || p && l(!1, { e: t, trigger: "document" });
    };
    return document.addEventListener("mousedown", n), document.addEventListener("touchend", n), () => {
      document.removeEventListener("mousedown", n), document.removeEventListener("touchend", n);
    };
  }, [v, p, l, d, c]);
  function E() {
    return v ? {
      onMouseEnter: () => {
        c === "hover" && clearTimeout(u.current);
      },
      onMouseLeave: (n) => {
        c === "hover" && (clearTimeout(u.current), a({
          visibleTimer: u,
          delay: w,
          callback: () => l(!1, { e: n, trigger: "trigger-element-hover" })
        }));
      },
      onMouseDown: () => {
        clearTimeout(i.current), s.current = !0, i.current = window.setTimeout(() => {
          s.current = !1;
        });
      },
      onTouchEnd: () => {
        clearTimeout(i.current), s.current = !0, i.current = window.setTimeout(() => {
          s.current = !1;
        });
      }
    } : {};
  }
  function D(n, t) {
    return v ? {
      ref: R(d, t),
      onMouseDown: (e) => {
        var o, r;
        c === "mousedown" && a({
          visibleTimer: u,
          delay: f,
          callback: () => l(!p, { e, trigger: "trigger-element-mousedown" })
        }), (r = (o = n.props).onMouseDown) == null || r.call(o, e);
      },
      onClick: (e) => {
        var o, r;
        c === "click" && a({
          visibleTimer: u,
          delay: f,
          callback: () => l(!p, { e, trigger: "trigger-element-click" })
        }), (r = (o = n.props).onClick) == null || r.call(o, e);
      },
      onTouchStart: (e) => {
        var o, r;
        (c === "hover" || c === "mousedown") && a({
          visibleTimer: u,
          delay: f,
          callback: () => l(!0, { e, trigger: "trigger-element-hover" })
        }), (r = (o = n.props).onTouchStart) == null || r.call(o, e);
      },
      onMouseEnter: (e) => {
        var o, r;
        c === "hover" && (clearTimeout(u.current), a({
          visibleTimer: u,
          delay: f,
          callback: () => l(!0, { e, trigger: "trigger-element-hover" })
        })), (r = (o = n.props).onMouseEnter) == null || r.call(o, e);
      },
      onMouseLeave: (e) => {
        var o, r;
        c === "hover" && (clearTimeout(u.current), a({
          visibleTimer: u,
          delay: w,
          callback: () => l(!1, { e, trigger: "trigger-element-hover" })
        })), (r = (o = n.props).onMouseLeave) == null || r.call(o, e);
      },
      onFocus: (...e) => {
        var o, r;
        c === "focus" && a({
          visibleTimer: u,
          delay: f,
          callback: () => l(!0, { trigger: "trigger-element-focus" })
        }), (r = (o = n.props).onFocus) == null || r.call(o, ...e);
      },
      onBlur: (...e) => {
        var o, r;
        c === "focus" && a({
          visibleTimer: u,
          delay: f,
          callback: () => l(!1, { trigger: "trigger-element-blur" })
        }), (r = (o = n.props).onBlur) == null || r.call(o, ...e);
      },
      onContextMenu: (e) => {
        var o, r;
        c === "context-menu" && (e.preventDefault(), a({
          visibleTimer: u,
          delay: f,
          callback: () => l(!0, { e, trigger: "context-menu" })
        })), (r = (o = n.props).onContextMenu) == null || r.call(o, e);
      },
      onKeyDown: (e) => {
        var o, r;
        (e == null ? void 0 : e.key) === h && a({
          visibleTimer: u,
          delay: f,
          callback: () => l(!1, { e, trigger: "keydown-esc" })
        }), (r = (o = n.props).onKeyDown) == null || r.call(o, e);
      }
    } : {};
  }
  function M(n) {
    var m;
    let t = Array.isArray(n) ? n[0] : n;
    return x(t) || (t = /* @__PURE__ */ L("span", { children: t })), P(t, D(t, ((m = t == null ? void 0 : t.props) == null ? void 0 : m.ref) || (t == null ? void 0 : t.ref)));
  }
  return {
    getTriggerNode: M,
    getPopupProps: E,
    triggerRef: d
  };
}
export {
  j as useTrigger
};
