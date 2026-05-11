"use client";
import { createContext as t } from "react";
import { NOOP as e } from "../utils/constants.mjs";
const s = t({
  // the original value is 'arco-'
  getFormElementId: () => "mx-",
  store: {
    clearFields: e,
    getFieldsValue: e,
    getFieldValue: e,
    getFieldError: e,
    getFieldsError: e,
    getTouchedFields: e,
    getFields: e,
    setFieldValue: e,
    setFieldsValue: e,
    setFields: e,
    resetFields: e,
    submit: e,
    validate: e,
    getFieldsState: e,
    scrollToField: e,
    getInnerMethods: () => ({
      registerField: e,
      innerGetStore: e,
      registerStateWatcher: e,
      registerWatcher: e,
      innerGetStoreStatus: e
    })
  }
}), i = t({}), l = t({
  errors: [],
  warnings: []
}), n = t({}), F = t({});
export {
  s as FormContext,
  l as FormFieldContext,
  i as FormItemContext,
  F as FormListContext,
  n as FormProviderContext
};
