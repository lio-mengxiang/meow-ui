import { getHTMLElementScroll as o } from "./getHTMLElementScroll.mjs";
import { getWindowScroll as t } from "./getWindowScroll.mjs";
import { isHTMLElement as e } from "./isHTMLElement.mjs";
function n(r) {
  return r === window || !e(r) ? t() : o(r);
}
export {
  n as getNodeScroll
};
