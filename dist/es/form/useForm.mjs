"use client";
import { useRef as l } from "react";
import s from "./store.mjs";
function n() {
  const e = new s();
  return {
    getFieldsValue: e.getFieldsValue,
    getFieldValue: e.getFieldValue,
    getFieldError: e.getFieldError,
    getFieldsError: e.getFieldsError,
    getTouchedFields: e.getTouchedFields,
    getFields: e.getFields,
    setFieldValue: e.setFieldValue,
    setFieldsValue: e.setFieldsValue,
    setFields: e.setFields,
    resetFields: e.resetFields,
    clearFields: e.clearFields,
    submit: e.submit,
    validate: e.validate,
    scrollToField: () => {
    },
    getFieldsState: e.getFieldsState,
    // arco 内部使用，业务万不可调用
    getInnerMethods: (t) => {
      const r = {};
      return t && [
        "registerField",
        "registerWatcher",
        "registerStateWatcher",
        "registerFormWatcher",
        "innerSetInitialValues",
        "innerSetInitialValue",
        "innerSetCallbacks",
        "innerSetFieldValue",
        "innerGetStore",
        "innerGetStoreStatus",
        "innerGetFieldValue",
        "innerCollectFormState"
      ].forEach((i) => {
        r[i] = e[i];
      }), r;
    }
  };
}
function F(e) {
  const t = l(e);
  return t.current || (e ? t.current = e : t.current = n()), [t.current];
}
export {
  n as getFormInstance,
  F as useForm
};
