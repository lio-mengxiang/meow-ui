var _ = Object.defineProperty;
var j = (g, t, e) => t in g ? _(g, t, { enumerable: !0, configurable: !0, writable: !0, value: e }) : g[t] = e;
var i = (g, t, e) => j(g, typeof t != "symbol" ? t + "" : t, e);
import { SUBMIT_STATUS as F } from "./constants.mjs";
import { iterativelyGetKeys as T, cloneDeep as c, set as n, get as f } from "./utils.mjs";
import { has as w } from "../node_modules/.pnpm/es-toolkit@1.46.0/node_modules/es-toolkit/dist/compat/object/has.mjs";
import { omit as B } from "../utils/omit.mjs";
import { setWith as G } from "../node_modules/.pnpm/es-toolkit@1.46.0/node_modules/es-toolkit/dist/compat/object/setWith.mjs";
import { isObject as E, isArray as u, isExist as R } from "../utils/is.mjs";
import { isFunction as v } from "../node_modules/.pnpm/es-toolkit@1.46.0/node_modules/es-toolkit/dist/predicate/isFunction.mjs";
class U extends Error {
  constructor(e) {
    super("form validate error, get errors by error.errors");
    i(this, "errors", {});
    this.errors = e;
  }
}
class x {
  constructor() {
    // 表示的 Form 的提交状态而非单个字段的提交状态。
    // 只有在触发表单 reset（原生 reset，而非当前的 resetFields） 时，才会回到  init 状态（目前没有支持 form.reset，所以没有这块逻辑）
    i(this, "submitStatus", F.INIT);
    i(this, "registerFields", []);
    // 所有 form item value 的变动，都会通知这里注册到的 watcher
    i(this, "registerWatchers", []);
    // 所有 form item 内部 errors, validating, touched 状态的变化，都会通知这里注册到的 watcher
    i(this, "registerStateWatchers", []);
    // 所有 form 整体 的变动，都会通知这里注册到的 watcher
    i(this, "registerFormWatchers", []);
    // 和formControl 的 touched属性不一样。 只要被改过的字段，这里就会存储。并且不会跟随formControl被卸载而清除。
    // reset 的时候清除
    i(this, "touchedFields", {});
    i(this, "store", {});
    i(this, "initialValues", {});
    i(this, "callbacks", {});
    // 告知 form 状态改变，进行状态收集
    i(this, "innerCollectFormState", () => {
      this.notifyStateWatchers();
    });
    i(this, "innerSetCallbacks", (t) => {
      this.callbacks = t;
    });
    i(this, "registerFormWatcher", (t) => (this.registerFormWatchers.push(t), () => {
      this.registerFormWatchers = this.registerFormWatchers.filter(
        (e) => e !== t
      );
    }));
    i(this, "registerStateWatcher", (t) => (this.registerStateWatchers.push(t), () => {
      this.registerStateWatchers = this.registerStateWatchers.filter(
        (e) => e !== t
      );
    }));
    i(this, "registerWatcher", (t) => (this.registerWatchers.push(t), () => {
      this.registerWatchers = this.registerWatchers.filter((e) => e !== t);
    }));
    // 收集所有control字段，并在组件卸载时移除
    i(this, "registerField", (t) => (this.registerFields.push(t), this.notifyWatchers(), () => {
      this.registerFields = this.registerFields.filter((e) => e !== t), this.notifyWatchers();
    }));
    // hasField为true时，只返回传入field属性的control实例
    // isFormList 目前只在校验时需要包含
    // TODO formlist 实现缺陷，待优化
    i(this, "getRegisteredFields", (t, e) => t ? this.registerFields.filter(
      (r) => {
        var s;
        return r.hasFieldProps() && ((e == null ? void 0 : e.containFormList) || !((s = r.props) != null && s.isFormList));
      }
    ) : this.registerFields);
    // 获取props.field === field 的control组件。
    i(this, "getRegisteredField", (t) => this.registerFields.filter((e) => e.props.field === t)[0]);
    // 通知所有的FormItem进行更新。
    // setFieldValue: 外部调用setFieldsValue (setFieldValue等)方法触发更新
    // innerSetValue: 控件例如Input，通过onChange事件触发的更新
    // reset：重置
    i(this, "notify", (t, e) => {
      (t === "setFieldValue" || t === "innerSetValue" && !e.ignore) && this._pushTouchField(
        e.changeValues ? T(e.changeValues) : this._getIterativelyKeysByField(e.field)
      ), this.registerFields.forEach((r) => {
        var s;
        (s = r.onStoreChange) == null || s.call(r, t, {
          ...e,
          current: this.store
        });
      });
    });
    i(this, "innerSetInitialValues", (t) => {
      t && (this.initialValues = c(t), Object.keys(t).forEach((e) => {
        n(this.store, e, t[e]);
      }));
    });
    i(this, "innerSetInitialValue", (t, e) => {
      t && (this.initialValues[t] = e, this._inTouchFields(t) || n(this.store, t, f(this.initialValues, t)));
    });
    /**
     *
     * 内部使用，更新value，会同时触发onChange 和 onValuesChange
     * @options.isFormList  强制更新field对应的组件包括其子组件,form
     */
    i(this, "innerSetFieldValue", (t, e, r) => {
      if (!t) return;
      const s = c(this.store);
      n(this.store, t, e), this.triggerValuesChange({
        [t]: e
      }), this.triggerTouchChange({ [t]: e }), this.notify("innerSetValue", {
        prev: s,
        field: t,
        ...r,
        changeValues: { [t]: e }
      });
    });
    // 内部使用
    i(this, "innerGetStore", () => this.store);
    // 目前返回提交状态，后续统一维护 errors,warnings 后，这里可进行拓展
    i(this, "innerGetStoreStatus", () => ({
      submitStatus: this.submitStatus
    }));
    // 内部使用，返回原始对象，注入到组件的 value 都从这里获取值，cloneDeep 后的值每次引用地址是不同的
    i(this, "innerGetFieldValue", (t) => f(this.store, t));
    // 获取所有被操作过的字段
    i(this, "getTouchedFields", () => this.getRegisteredFields(!0).filter((t) => t.isTouched()).map((t) => t.props.field));
    // 外部调用设置表单字段值
    i(this, "setFieldValue", (t, e) => {
      t && this.setFields({
        [t]: { value: e }
      });
    });
    // 外部调用，设置多个表单控件的值
    i(this, "setFieldsValue", (t) => {
      if (E(t)) {
        const e = Object.keys(t), r = {};
        e.forEach((s) => {
          r[s] = {
            value: t[s]
          };
        }), this.setFields(r);
      }
    });
    // 外部调用，设置多个表单控件的值，以及 error，touch 信息。
    i(this, "setFields", (t) => {
      const e = Object.keys(t), r = {};
      e.forEach((s) => {
        const h = t[s], o = c(this.store);
        if (h) {
          const a = {};
          "error" in h && (a.errors = h.error), "warning" in h && (a.warnings = h.warning), "touched" in h && (a.touched = h.touched), "value" in h && (n(this.store, s, h.value), r[s] = h.value), this.notify("setFieldValue", {
            data: a,
            prev: o,
            field: s,
            changeValues: { [s]: h.value }
          });
        }
      }), this.triggerValuesChange(r);
    });
    i(this, "getFieldValue", (t) => c(f(this.store, t)));
    // 获取单个字段的错误信息。
    i(this, "getFieldError", (t) => {
      const e = this.getRegisteredField(t);
      return e ? e.getErrors() : null;
    });
    // 获取传入字段/全部的错误信息
    i(this, "getFieldsError", (t) => {
      const e = {};
      return u(t) ? t.forEach((r) => {
        const s = this.getFieldError(r);
        s && (e[r] = s);
      }) : this.getRegisteredFields(!0, { containFormList: !0 }).forEach(
        (r) => {
          r.getErrors() && (e[r.props.field] = r.getErrors());
        }
      ), e;
    });
    i(this, "getFields", () => c(this.store));
    i(this, "getFieldsValue", (t) => {
      const e = {};
      return u(t) ? (t.forEach((r) => {
        n(e, r, this.getFieldValue(r));
      }), e) : (this.getRegisteredFields(!0).forEach(({ props: { field: r } }) => {
        const s = f(this.store, r);
        n(e, r, s);
      }), e);
    });
    i(this, "resetFields", (t) => {
      const e = c(this.store), r = R(t) && !u(t) ? [t] : t;
      if (r && u(r)) {
        const s = {};
        r.forEach((h) => {
          n(this.store, h, f(this.initialValues, h)), s[h] = f(this.store, h);
        }), this.triggerValuesChange(s), this.notify("reset", { prev: e, field: r }), this._popTouchField(r);
      } else {
        const s = {};
        Array.from(
          /* @__PURE__ */ new Set([
            ...Object.keys(this.store),
            ...Object.keys(this.initialValues)
          ])
        ).forEach((o) => {
          const a = f(this.initialValues, o);
          n(this.store, o, a), s[o] = a;
        }), this.triggerValuesChange(s), this._popTouchField(), this.notify("reset", {
          prev: e,
          field: Object.keys(s)
          // 精准通知
        });
      }
    });
    // 这坨代码好烂啊。。有时间一定重构 。。 一定。。 一定！！！
    // 我已经帮字节团队重构了
    /**
     * 对外暴露的校验接口，需兼容历史调用方式。
     *
     * 支持以下任意组合：
     * 1. 仅字段：validate(['name', 'age'])
     * 2. 仅配置：validate({ validateOnly: true })
     * 3. 仅回调：validate((errors, values) => {...})
     * 4. 字段 + 回调：validate(['name'], (errors, values) => {...})
     *
     * 内部通过“猜参数”完成解析：
     * - 字段：找字段 (controlItems)：判断第一个参数是不是数组。如果是，就去所有注册的表单控件 (allItems) 里过滤出匹配的控件；如果不是，就默认校验整个表单的所有控件。
     * - 配置：找配置 (options)：判断第一个或第二个参数是不是对象（isObject）。谁是对象，就把谁当作校验配置（比如 validateOnly）。
     * - 回调：找回调 (callback)：在一堆参数里挨个找，谁是函数（isFunction），就把谁当成结束后的回调函数。如果都没传，就给一个默认的空函数 () => {}。
     */
    i(this, "validate", (t, e, r) => {
      const s = this.getRegisteredFields(!0, {
        containFormList: !0
      }), h = u(t) && t.length ? s.filter(
        (d) => t.indexOf(d.props.field) > -1
      ) : s, o = E(t) ? t : E(e) ? e : {}, a = v(t) ? t : v(e) ? e : r, W = (d, p) => {
        const k = h.map(
          (S) => o != null && o.validateOnly ? S.validateFieldOnly() : S.validateField()
        ), I = (S) => {
          if (!(o != null && o.validateOnly)) {
            const { onValidateFail: l } = this.callbacks;
            l == null || l(S, o);
          }
        };
        Promise.all(k).then((S) => {
          let l = {};
          const y = {};
          S.forEach((m) => {
            var b;
            m.error && (l = { ...l, ...m.error });
            const V = this.getRegisteredField(m.field);
            (b = V == null ? void 0 : V.props) != null && b.isFormList || n(y, m.field, m.value);
          }), Object.keys(l).length > 0 ? (I(l), a ? a(l, c(y)) : p == null || p(new U(l))) : a ? a(null, c(y)) : d == null || d(c(y));
        });
      };
      if (a)
        W();
      else
        return new Promise((d, p) => {
          W(d, p);
        });
    });
    i(this, "toggleSubmitStatus", (t) => {
      this.submitStatus = t, this.innerCollectFormState(), this.notifyFormWatcher();
    });
    i(this, "submit", () => {
      this.toggleSubmitStatus(F.SUBMITTING), this.validate((t, e) => {
        let r;
        const { onSubmit: s, onSubmitFailed: h } = this.callbacks;
        !t && s && (r = s(e)), t && h && (r = h(t)), r instanceof Promise ? r.then((o) => (this.toggleSubmitStatus(F.SUCCESS), o)).catch((o) => (this.toggleSubmitStatus(F.ERROR), Promise.reject(o))) : this.toggleSubmitStatus(
          t ? F.ERROR : F.SUCCESS
        );
      });
    });
    i(this, "getFieldsState", (t) => {
      const e = {}, r = (s) => {
        if (!s)
          return null;
        const h = s.getErrors();
        return {
          errors: h ? [h] : [],
          warnings: s.getWarnings(),
          validateStatus: s.getValidateStatus(),
          isSubmitting: this.submitStatus === F.SUBMITTING,
          isTouched: s.isTouched(),
          value: this.getFieldValue(s.props.field)
        };
      };
      return u(t) ? (t.forEach((s) => {
        e[s] = r(this.getRegisteredField(s));
      }), e) : (this.getRegisteredFields(!0).forEach((s) => {
        e[s.props.field] = r(s);
      }), e);
    });
    i(this, "clearFields", (t) => {
      const e = c(this.store), r = R(t) && !u(t) ? [t] : t;
      if (r && u(r)) {
        const s = {}, h = this.getRegisteredFields(!0).map(
          (a) => a.props.field
        ), o = r.filter((a) => h.includes(a));
        if (o.length === 0) return;
        o.forEach((a) => {
          n(this.store, a, void 0), s[a] = void 0;
        }), this.triggerValuesChange(s), this.notify("setFieldValue", {
          prev: e,
          field: o,
          // ✅ 修复：这里必须严格使用 validFields
          data: {
            errors: null,
            warnings: null
          }
        });
      } else {
        const s = {};
        if (this.getRegisteredFields(!0).forEach((h) => {
          const o = h.props.field;
          n(this.store, o, void 0), s[o] = void 0;
        }), Object.keys(s).length === 0) return;
        this.triggerValuesChange(s), this.notify("setFieldValue", {
          prev: e,
          field: Object.keys(s),
          data: {
            errors: null,
            warnings: null
          }
        });
      }
    });
  }
  notifyWatchers() {
    this.registerWatchers.forEach((t) => {
      t();
    });
  }
  // 注册监听全局状态的 watcher
  notifyFormWatcher() {
    this.registerFormWatchers.forEach((t) => {
      t();
    });
  }
  notifyStateWatchers() {
    this.registerStateWatchers.forEach((t) => {
      t();
    });
  }
  triggerValuesChange(t) {
    if (t && Object.keys(t).length) {
      const { onValuesChange: e } = this.callbacks;
      e == null || e(t, this.getFields());
    }
    this.notifyWatchers();
  }
  triggerTouchChange(t) {
    if (t && Object.keys(t).length) {
      const { onChange: e } = this.callbacks;
      e == null || e(t, this.getFields());
    }
  }
  _getIterativelyKeysByField(t) {
    if (!t)
      return [];
    const r = [].concat(t).map((s) => T(n({}, s, void 0))).reduce((s, h) => s.concat(h), []);
    return [t, ...r];
  }
  _inTouchFields(t) {
    return this._getIterativelyKeysByField(t).some((r) => w(this.touchedFields, r));
  }
  _popTouchField(t) {
    t === void 0 && (this.touchedFields = {});
    const e = this._getIterativelyKeysByField(t);
    this.touchedFields = B(this.touchedFields, e);
  }
  _pushTouchField(t) {
    [].concat(t).forEach((e) => {
      G(this.touchedFields, e, void 0, Object);
    });
  }
}
export {
  x as default
};
