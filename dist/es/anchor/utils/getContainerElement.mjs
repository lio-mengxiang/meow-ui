import { isWindow as t } from "../../utils/is.mjs";
function o(e) {
  return t(e) ? document.documentElement || document.body : e;
}
export {
  o as getContainerElement
};
