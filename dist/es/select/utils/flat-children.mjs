import { isArray as _, isString as y, isNumber as w } from "../../utils/is.mjs";
import { fillNBSP as L } from "../../utils/fillNBSP.mjs";
function S({ options: h, filterOption: c }, {
  inputValue: t = ""
}, {
  optionInfoMap: a = /* @__PURE__ */ new Map(),
  optionValueList: u = [],
  customNodeCount: d = 0,
  isGroup: f = !1
} = {}) {
  let i = [];
  const b = ({ label: e, value: r }, l, s) => !e && !r && !l ? (d++, `custom_node_${d}`) : s ? `group_${d}` : `option_${d}`, g = (e, r) => {
    const l = e.value;
    let s = !0;
    if (c === !0 ? s = l !== void 0 && String(l).toLowerCase().indexOf(t.toLowerCase()) !== -1 : typeof c == "function" && (s = !t || c(t, e)), !a.get(l)) {
      const v = b(e), n = a.size, x = {
        label: e.label,
        value: l,
        disabled: e.disabled,
        extra: e.extra,
        _key: v,
        _index: n,
        _origin: r,
        _valid: s,
        // 【新增】如果是后代元素，增加 grouped 属性
        grouped: f ? !0 : void 0
      };
      a.set(l, x), u.push(l), s && i.push(x);
    }
  };
  return _(h) && h.length && h.forEach((e) => {
    if ((y(e) || w(e)) && (e = {
      label: e,
      value: e
    }), e.children && _(e.children)) {
      const { childrenList: r } = S(
        { options: e.children, filterOption: c },
        { inputValue: t },
        { optionInfoMap: a, optionValueList: u, customNodeCount: d, isGroup: !0 }
      );
      if (r.length) {
        const l = b(e, null, !0);
        i.push({
          label: e.label,
          value: l,
          disabled: e.disabled === !0,
          extra: e.extra,
          _key: l,
          _index: -1,
          _origin: "options",
          _valid: !0,
          isGroupTitle: !0
        }), i = i.concat(r);
      }
    } else
      g(
        {
          label: L(e.label),
          value: e.value,
          disabled: e.disabled === !0,
          extra: e.extra
        },
        "options"
      );
  }), {
    childrenList: i,
    optionInfoMap: a,
    optionValueList: u
  };
}
export {
  S as flatChildren
};
