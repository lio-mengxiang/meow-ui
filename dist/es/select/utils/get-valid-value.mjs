import { isEmptyValue as m } from "./is-empty-value.mjs";
import { isObject as i } from "../../utils/is.mjs";
function y(r, f, n) {
  return n && (f ? r = Array.isArray(r) ? r.map((o) => i(o) && "value" in o ? o.value : o) : r : r = i(r) && "value" in r ? r.value : r), m(r, f) ? f ? [] : void 0 : r;
}
export {
  y as getValidValue
};
