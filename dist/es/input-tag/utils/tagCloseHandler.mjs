import { REMOVE as u } from "../constants.mjs";
import { valueChangeHandler as C } from "./valueChangeHandler.mjs";
function h({
  item: t,
  index: r,
  event: s,
  onRemove: a,
  value: l,
  disabled: c,
  readOnly: f,
  setValue: i,
  onChange: p,
  labelInValue: g
}) {
  a == null || a(t, r, s), C({
    disabled: c,
    readOnly: f,
    setValue: i,
    value: [...l.slice(0, r), ...l.slice(r + 1)],
    onChange: p,
    labelInValue: g,
    reason: u
  });
}
export {
  h as tagCloseHandler
};
