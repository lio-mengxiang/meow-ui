"use client";
import { jsx as ie } from "react/jsx-runtime";
import { useMemo as ke, useRef as h, useEffect as T, useCallback as we, useImperativeHandle as Ae } from "react";
import { Popover as Ce } from "../../popover/index.mjs";
import { getHotkeyHandler as Ie } from "../../utils/get-hotkey-handler.mjs";
import { Esc as Oe, Enter as xe, ArrowUp as Te, ArrowDown as Pe, Tab as Se } from "../../utils/keycode.mjs";
import { SelectInnerContext as Fe } from "../inner-context.mjs";
import { flatChildren as Ee } from "../utils/flat-children.mjs";
import { useMergeValue as P } from "../../hooks/use-merge-value.mjs";
import { getValidValue as le } from "../utils/get-valid-value.mjs";
import { isEmptyValue as ne } from "../utils/is-empty-value.mjs";
import { isArray as re, isFunction as Ge, isObject as S } from "../../utils/is.mjs";
function qe(s) {
  const {
    children: ae,
    renderFormat: B,
    disabled: N,
    readOnly: _,
    showSearch: $,
    tokenSeparators: F,
    options: q,
    labelInValue: w,
    // trigger = 'click',
    filterOption: z = !0,
    onChange: J,
    onSelect: oe,
    onDeselect: se,
    onClear: E,
    onSearch: A,
    onFocus: ue,
    onBlur: G,
    onVisibleChange: C,
    onInputValueChange: L,
    onPaste: M,
    onKeyDown: H,
    isMultiple: K,
    offsetDistance: ce = 4,
    offsetSkidding: fe,
    destroyOnClose: de = !0,
    ref: pe
  } = s, o = K, [n, I] = P(o ? [] : void 0, {
    value: "value" in s ? le(s.value, o, w) : void 0,
    defaultValue: "defaultValue" in s ? le(s.defaultValue, o, w) : void 0
  }), [v, ve, Q] = P("", {
    value: "inputValue" in s ? s.inputValue || "" : void 0
  }), [c, be] = P(!1, {
    defaultValue: s.defaultPopupVisible,
    value: s.popupVisible
  }), [V, f] = P(void 0, {}), { childrenList: a, optionInfoMap: p } = ke(() => {
    const e = Ee(
      { options: q, filterOption: z },
      {
        inputValue: v
      }
    ), t = e.childrenList.find(
      (l) => !l.isGroupTitle && !l.disabled
    );
    return f(t ? t.value : void 0), e;
  }, [q, z, v, f]), O = h(null), m = h([]), W = h(v), D = h(null), x = h(0), me = ne(n, o), g = (e, t) => {
    (e !== W.current || t !== D.current) && (ve(e), W.current = e, D.current = t, L == null || L(e, t));
  }, b = (e, t) => {
    (t == null ? void 0 : t.trigger) === "trigger-element-click" && c && e === !1 && $ || c !== e && (be(e), C == null || C(e));
  };
  T(() => {
    o ? Array.isArray(n) || I(n === void 0 ? [] : [n]) : Array.isArray(n) && I(n.length === 0 ? void 0 : n[0]);
  }, [o, n, I]), T(() => {
    m.current = m.current.filter((e) => o ? re(n) && n.indexOf(e.value) > -1 : e.value === n);
  }, [n, o]), T(() => {
    const { current: e } = D;
    Q === v && (e === "manual" || e === "optionListHide") && (A == null || A(v, e));
  }, [v, A, Q]);
  const X = h(c);
  T(() => {
    if (c && !X.current) {
      let e;
      if (o) {
        const i = n;
        i.length > 0 && (e = i[i.length - 1]);
      } else
        n != null && (e = n);
      let t = !1;
      if (e !== void 0) {
        const i = p.get(e);
        i && !i.disabled && !i.isGroupTitle && (t = !0);
      }
      let l;
      t && (l = e), f(l !== void 0 ? l : void 0);
    }
    X.current = c;
  }, [c, n, o, p, f]);
  const R = we(
    (e) => {
      const t = p.get(e);
      if (t) {
        const i = m.current.findIndex(
          (r) => r.value === e
        );
        return i > -1 ? m.current.splice(i, 1, { value: e, option: t }) : m.current.push({ value: e, option: t }), t;
      }
      const l = m.current.find((i) => i.value === e);
      return l && l.option;
    },
    [p]
  ), U = (e, t = ne(e, o)) => {
    let l = e;
    const i = e === void 0 ? void 0 : Array.isArray(e) ? e.map(R) : R(e);
    if (w && !t) {
      const r = (u, d) => {
        if (d)
          return d.label;
        const k = "value" in s ? s.value : "defaultValue" in s ? s.defaultValue : null;
        if (Array.isArray(k)) {
          for (const j of k)
            if (S(j) && j.value === u)
              return j.label;
        } else if (S(k) && k.value === u)
          return k.label;
      };
      Array.isArray(e) ? l = e.map((u, d) => ({
        value: u,
        label: r(u, i[d])
      })) : l = {
        value: e,
        label: r(e, i)
      };
    }
    return { option: i, value: l };
  }, y = (e) => {
    if (I(e), J) {
      const t = U(e);
      J(t.value, t.option);
    }
  }, Y = (e, t) => {
    if (t === "remove" || t === "add" && p.get(e)) {
      const l = t === "add" ? n.concat(e) : n.filter((r) => r !== e), i = t === "add" ? oe : se;
      if (y(l), typeof i == "function") {
        const r = U(
          e,
          !1
        );
        i(
          r.value,
          r.option
        );
      }
    }
  }, Z = (e, t) => {
    t || (o ? (Y(
      e,
      n.indexOf(e) === -1 ? "add" : "remove"
    ), g("", "optionChecked")) : (e !== n && y(e), g("", "optionChecked"), setTimeout(() => {
      b(!1);
    })));
  }, ee = Ie(
    /* @__PURE__ */ new Map([
      [Oe.code, () => b(!1)],
      [
        xe.code,
        () => {
          if (c) {
            const e = p.get(V);
            e && Z(V, e.disabled);
          } else
            b(!0);
        }
      ],
      [
        Te.code,
        () => {
          if (c && a.length > 0) {
            const e = a.findIndex(
              (i) => i.value === V
            );
            if (e === -1) {
              const i = a.find(
                (r) => !r.isGroupTitle && !r.disabled
              );
              return i && f(i.value), !1;
            }
            let t = e - 1;
            const l = e;
            for (; t >= 0 && (a[t].isGroupTitle || a[t].disabled); )
              t--;
            if (t < 0) {
              for (t = a.length - 1; t >= 0 && (a[t].isGroupTitle || a[t].disabled); )
                t--;
              if (t < 0 || t === l) return !1;
            }
            return f(a[t].value), !1;
          }
        }
      ],
      [
        Pe.code,
        () => {
          if (c && a.length > 0) {
            const e = a.findIndex(
              (i) => i.value === V
            );
            if (e === -1) {
              const i = a.find(
                (r) => !r.isGroupTitle && !r.disabled
              );
              return i && f(i.value), !1;
            }
            let t = e + 1;
            const l = e;
            for (; t < a.length && (a[t].isGroupTitle || a[t].disabled); )
              t++;
            if (t >= a.length) {
              for (t = 0; t < a.length && (a[t].isGroupTitle || a[t].disabled); )
                t++;
              if (t >= a.length || t === l)
                return !1;
            }
            return f(a[t].value), !1;
          }
        }
      ],
      [
        Se.code,
        // 按tab键切换，关闭开启的弹出框
        () => b(!1)
      ]
    ])
  ), te = (e) => {
    if (x.current = null, o && re(F) && F.length) {
      const t = e.split(new RegExp(`[${F.join("")}]`));
      if (t.length > 1) {
        x.current = Date.now();
        const l = t.filter(
          (u, d) => u && t.indexOf(u) === d
        ), i = n.slice(0);
        let r = !1;
        l.forEach((u) => {
          i.indexOf(u) === -1 && p.get(u) && (i.push(u), r = !0);
        }), r && y(i);
      }
    }
    return !!x.current;
  }, ge = {
    onFocus: ue,
    onBlur: (e) => {
      G == null || G(e), c || g("", "optionListHide");
    },
    onKeyDown: (e) => {
      ee(e), H == null || H(e);
    },
    onChangeInputValue: (e, { nativeEvent: { inputType: t } }) => {
      t !== "insertFromPaste" && te(e), x.current ? g("", "tokenSeparator") : g(e, "manual"), !c && e && b(!0);
    },
    onPaste: (e) => {
      te(e.clipboardData.getData("text")), M == null || M(e);
    },
    // Option Items
    onRemoveCheckedItem: (e, t, l) => {
      l.stopPropagation(), Y(n[t], "remove");
    }
  }, he = (e) => {
    if (e.stopPropagation(), o) {
      const t = n.filter((l) => {
        const i = p.get(l);
        return i && i.disabled;
      });
      y(t);
    } else
      y(void 0);
    g("", "manual"), f(void 0), E == null || E(c);
  };
  Ae(
    pe,
    () => {
      var e;
      return {
        dom: (e = O.current) == null ? void 0 : e.dom,
        focus() {
          var t, l;
          (l = (t = O.current) == null ? void 0 : t.focus) == null || l.call(t);
        },
        blur() {
          var t, l;
          (l = (t = O.current) == null ? void 0 : t.blur) == null || l.call(t);
        }
      };
    },
    []
  );
  const Ve = (e) => {
    const t = R(e);
    let l;
    if (Ge(B)) {
      const i = U(e, !1);
      l = B(
        i.option || null,
        i.value
      );
    } else {
      let i = !1;
      if (w) {
        const r = s.value || s.defaultValue;
        if (Array.isArray(r)) {
          const u = r.find(
            (d) => S(d) && d.value === e
          );
          u && (l = u.label, i = !0);
        } else S(r) && (l = r.label, i = !0);
      }
      !i && t && "label" in t && (l = t.label);
    }
    return {
      text: l,
      disabled: t == null ? void 0 : t.disabled
    };
  }, ye = {
    childrenList: a,
    // 这是经过 filterOption 筛选后的列表
    selectedValue: n,
    // 当前选中的值
    isMultipleMode: o,
    handleClearClick: he,
    handleOptionClick: Z,
    valueActive: V,
    setValueActive: f
  };
  return /* @__PURE__ */ ie(
    Fe.Provider,
    {
      value: {
        // trigger,
        disabled: N,
        readOnly: _,
        popupVisible: c,
        onVisibleChange: C,
        tryUpdatePopupVisible: b,
        selectViewEventHandlers: ge,
        refSelectView: O,
        value: n,
        inputValue: v,
        isNoOptionSelected: me,
        isMultipleMode: o,
        renderText: Ve,
        hotkeyHandler: ee,
        showSearch: $,
        isMultiple: K,
        ...ye
      },
      children: /* @__PURE__ */ ie(
        Ce.Root,
        {
          trigger: "click",
          disabled: N,
          readOnly: _,
          offsetDistance: ce,
          offsetSkidding: fe,
          visible: c,
          onVisibleChange: b,
          placement: "bottom-start",
          destroyOnClose: de,
          children: ae
        }
      )
    }
  );
}
export {
  qe as SelectRoot
};
