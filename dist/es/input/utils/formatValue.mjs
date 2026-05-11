import { isUndefined as n, isString as f } from "../../utils/is.mjs";
function o(r, t) {
  let i;
  return r !== null && !n(r) && !f(r) ? i = String(r) : i = r || "", t ? i.slice(0, t) : i;
}
export {
  o as formatValue
};
