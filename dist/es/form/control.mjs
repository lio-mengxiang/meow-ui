"use client";
var P = Object.defineProperty;
var D = (p, c, e) => c in p ? P(p, c, { enumerable: !0, configurable: !0, writable: !0, value: e }) : p[c] = e;
var r = (p, c, e) => D(p, typeof c != "symbol" ? c + "" : c, e);
import { jsx as U, Fragment as k } from "react/jsx-runtime";
import V, { Component as W, isValidElement as R } from "react";
import { warn as S } from "../utils/warning.mjs";
import { FormItemContext as _ } from "./context.mjs";
import { isFieldMatch as I, schemaValidate as C, isSyntheticEvent as L, ID_SUFFIX as $ } from "./utils.mjs";
import { isBoolean as z, isArray as w, isNullOrUndefined as N, isFunction as f } from "../utils/is.mjs";
import { isEqual as y } from "../node_modules/.pnpm/es-toolkit@1.46.0/node_modules/es-toolkit/dist/predicate/isEqual.mjs";
import { get as x } from "../node_modules/.pnpm/es-toolkit@1.46.0/node_modules/es-toolkit/dist/compat/object/get.mjs";
import { set as O } from "../node_modules/.pnpm/es-toolkit@1.46.0/node_modules/es-toolkit/dist/compat/object/set.mjs";
import { cs as A } from "../utils/classNames.mjs";
class M extends W {
  constructor(e, t) {
    super(e);
    // 校验信息
    r(this, "errors", null);
    // 校验 warning 信息
    r(this, "warnings", null);
    // undefined => validating => success / error => (validating or undefined)
    r(this, "validateStatus");
    // 是否被用户操作过
    r(this, "touched");
    r(this, "isDestroyed", !1);
    // 保存 props.children 或函数类型 props.children() 的返回值
    r(this, "childrenElement", null);
    r(this, "removeRegisterField");
    // 触发 store 进行状态收集
    r(this, "triggerStateCollect", () => {
      const { innerCollectFormState: e } = this.context.store.getInnerMethods(!0);
      e();
    });
    // 切换校验状态
    r(this, "toggleValidateStatus", (e) => {
      this.validateStatus = e, this.triggerStateCollect();
    });
    // 切换 touch 状态
    r(this, "toggleTouched", (e) => {
      this.touched = z(e) ? e : !this.touched, this.triggerStateCollect();
    });
    r(this, "setWarnings", (e) => {
      this.warnings = e, this.triggerStateCollect();
    });
    r(this, "setErrors", (e) => {
      this.errors = e, this.triggerStateCollect();
    });
    r(this, "getErrors", () => this.errors);
    r(this, "getWarnings", () => this.warnings || []);
    r(this, "isTouched", () => this.touched);
    r(this, "getValidateStatus", () => this.props.validateStatus ? this.props.validateStatus : this.validateStatus);
    r(this, "hasFieldProps", () => !!this.props.field);
    r(this, "clearFormItemError", (e = this.props.field) => {
      this.errors = null, this.warnings = null;
      const { updateFormItem: t } = this.context;
      t == null || t(e, { errors: null, warnings: null });
    });
    r(this, "updateFormItem", () => {
      this.isDestroyed || this.forceUpdate();
    });
    r(this, "getFieldValue", () => {
      const e = this.props.field, t = this.context.store;
      return e ? t.getInnerMethods(!0).innerGetFieldValue(e) : void 0;
    });
    r(this, "onStoreChange", (e, t) => {
      const i = w(t.field) ? t.field : [t.field], { field: s, shouldUpdate: o, dependencies: l } = this.props, a = (g) => {
        if (l && o && S(!0, "`shouldUpdate` of the `Form.Item` will be ignored."), l)
          w(l) && l.some((n) => I(n, i)) && this.isTouched() && this.validateField();
        else if (o) {
          let n = !1;
          f(o) ? n = o(t.prev, t.current, {
            field: t.field,
            ...g
          }) : n = !y(t.prev, t.current), n && this.updateFormItem();
        }
      };
      switch (e) {
        case "reset":
          this.toggleTouched(!1), this.toggleValidateStatus(void 0), this.setErrors(null), this.setWarnings(null), l || o ? a() : this.updateFormItem();
          break;
        case "innerSetValue":
          if (I(s, i)) {
            this.toggleTouched(!0), this.updateFormItem();
            return;
          }
          a({
            isInner: !0,
            isFormList: t.isFormList
          });
          break;
        case "setFieldValue":
          if (I(s, i)) {
            this.toggleTouched(!0), t.data && "touched" in t.data && this.toggleTouched(t.data.touched), t.data && "warnings" in t.data && this.setWarnings(
              N(t.data.warnings) ? [] : [].concat(t.data.warnings)
            ), t.data && "errors" in t.data ? this.setErrors(t.data.errors) : y(x(t.prev, s), x(t.current, s)) || this.setErrors(null), this.updateFormItem();
            return;
          }
          a();
          break;
      }
    });
    r(this, "innerSetFieldValue", (e, t) => {
      var l, a;
      if (!e) return;
      const { store: i } = this.context;
      i.getInnerMethods(!0).innerSetFieldValue(e, t);
      const o = {};
      O(o, e, t), (a = (l = this.props).onValuesChange) == null || a.call(l, o, {
        ...i.getFieldsValue()
      });
    });
    // 仅仅校验下值，不做任何状态变更
    r(this, "validateFieldOnly", () => {
      const { validateMessages: e } = this.context, { field: t, rules: i } = this.props, s = this.getFieldValue();
      return C(t, s, i, e).then(
        ({ error: o, warning: l }) => Promise.resolve({ error: o, value: s, warning: l, field: t })
      );
    });
    /**
     *
     * @param triggerType the value of validateTrigger.
     * @returns
     */
    r(this, "validateField", (e) => {
      const { validateTrigger: t, validateMessages: i } = this.context, { field: s, rules: o, validateTrigger: l } = this.props, a = this.getFieldValue(), g = () => {
        var h;
        const d = this.errors || ((h = this.warnings) == null ? void 0 : h.length);
        this.toggleValidateStatus("validating"), this.setErrors(null), this.setWarnings(null), d && this.updateFormItem();
      }, n = e ? (o || []).filter((d) => [].concat(
        d.validateTrigger || l || t
      ).indexOf(e) > -1) : o;
      return n != null && n.length && s ? (g(), C(s, a, n, i).then(
        ({ error: d, warning: h }) => {
          var u;
          return this.isDestroyed ? Promise.resolve({ error: null, value: a, field: s }) : (this.setErrors(
            d ? d[s] : null
          ), this.setWarnings(h || null), this.toggleValidateStatus(
            this.errors ? "error" : (u = this.warnings) != null && u.length ? "warning" : "success"
          ), this.updateFormItem(), Promise.resolve({ error: d, value: a, field: s }));
        }
      )) : Promise.resolve({ error: null, value: a, field: s });
    });
    // 每次 render 都会作为 onChange 传递给 children，需要保证引用地址不变
    // 所以 handleTrigger 需要声明在类上，并且直接作为 children.props.onChange
    r(this, "handleTrigger", (e, ...t) => {
      var h;
      const i = this.childrenElement || this.props.children, { store: s } = this.context, { field: o, trigger: l, normalize: a, getValueFromEvent: g } = this.props, n = f(g) ? g(e, ...t) : e;
      let d = n;
      if (L(n)) {
        S(
          !0,
          "changed value missed, please check whether extra elements is outta input/select controled by Form.Item"
        ), n.stopPropagation();
        return;
      }
      if (typeof a == "function")
        try {
          d = a(n, s.getFieldValue(o), {
            ...s.getFieldsValue()
          });
        } catch (u) {
          S(
            !0,
            `Error occurred while executing 'normalize' for field '${String(o)}': ${u instanceof Error ? u.message : String(u)}`
          ), d = n;
        }
      this.toggleTouched(!0), this.innerSetFieldValue(o, d), this.validateField(l), R(i) && ((h = i.props) != null && h[l]) && (this.props.isFormList || i.props[l](d, ...t));
    });
    r(this, "getChild", () => {
      const { children: e } = this.props, { store: t } = this.context;
      let i = e;
      return f(e) && (i = e(
        t.getFields(),
        {
          ...t
        },
        this.props.isFormList && {
          value: this.getFieldValue(),
          onChange: this.handleTrigger
        }
      )), this.childrenElement = i, i;
    });
    "initialValue" in e && this.hasFieldProps() && t.store.getInnerMethods(!0).innerSetInitialValue(e.field, e.initialValue);
  }
  componentDidMount() {
    const { store: e } = this.context;
    if (e) {
      const t = e.getInnerMethods(!0);
      this.removeRegisterField = t.registerField(this);
    }
    this.isDestroyed = !1;
  }
  componentDidUpdate(e) {
    e.field !== this.props.field && this.props._key && e._key === this.props._key && (this.updateFormItem(), this.clearFormItemError(e.field));
  }
  componentWillUnmount() {
    var e;
    this.clearFormItemError(), (e = this.removeRegisterField) == null || e.call(this), this.removeRegisterField = null, this.isDestroyed = !0;
  }
  /**
   * 收集rules里的validateTrigger字段
   */
  getValidateTrigger() {
    const e = this.props.validateTrigger || this.context.validateTrigger || "onChange", i = (this.props.rules || []).reduce((s, o) => s.concat(o.validateTrigger || e), []);
    return Array.from(new Set(i));
  }
  renderControl(e, t) {
    var E;
    const {
      field: i,
      trigger: s = "onChange",
      triggerPropName: o = "value",
      validateStatus: l,
      formatter: a
    } = this.props, { store: g, disabled: n } = this.context, d = "disabled" in this.props ? this.props.disabled : n, h = V.Children.only(e), u = {
      // used by label
      id: A(((E = h.props) == null ? void 0 : E.id) || { [`${t}${$}`]: t })
    };
    this.getValidateTrigger().forEach((v) => {
      u[v] = (b) => {
        var m, T;
        this.validateField(v), (T = (m = h.props) == null ? void 0 : m[v]) == null || T.call(m, b);
      };
    }), u[s] = this.handleTrigger, d !== void 0 && !("disabled" in h.props) && (u.disabled = d);
    let F = x(g.getInnerMethods(!0).innerGetStore(), i);
    return f(a) && (F = a(F)), u[o] = F, !l && this.errors && (u["data-error"] = !0), V.cloneElement(h, u);
  }
  render() {
    const { field: e, isFormList: t } = this.props, { getFormElementId: i } = this.context;
    let s = this.getChild();
    const o = this.hasFieldProps() ? i(e) : void 0;
    return this.hasFieldProps() && !t && V.Children.count(s) === 1 && (s = this.renderControl(s, o)), /* @__PURE__ */ U(k, { children: s });
  }
}
r(M, "defaultProps", {
  trigger: "onChange",
  triggerPropName: "value"
}), r(M, "contextType", _);
export {
  M as default
};
