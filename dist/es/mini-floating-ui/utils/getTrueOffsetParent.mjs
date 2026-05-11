import { isHTMLElement as r } from "./isHTMLElement.mjs";
function f(t) {
  return !r(t) || getComputedStyle(t).position === "fixed" ? null : t.offsetParent;
}
export {
  f as getTrueOffsetParent
};
