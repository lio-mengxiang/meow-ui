import { ADD as s } from "../constants.mjs";
import { valueChangeHandler as f } from "./valueChangeHandler.mjs";
import { isFunction as u } from "../../utils/is.mjs";
async function g({
  validate: t,
  inputValue: o,
  value: e,
  setInputValue: a,
  disabled: n,
  readOnly: c,
  setValue: i,
  onChange: l,
  labelInValue: m
}) {
  try {
    const r = u(t) ? await t(o, e) : !0;
    r && (f({
      disabled: n,
      readOnly: c,
      setValue: i,
      value: e.concat({
        value: r === !0 ? o : r,
        label: o
      }),
      onChange: l,
      labelInValue: m,
      reason: s
    }), a(""));
  } catch (r) {
    console == null || console.error(r);
  }
}
export {
  g as tryAddInputValueToTag
};
