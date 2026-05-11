import { getParentNode as t } from "./getParentNode.mjs";
import { isScrollParent as e } from "./isScrollParent.mjs";
import { getNodeName as o } from "./getNodeName.mjs";
import { isHTMLElement as m } from "./isHTMLElement.mjs";
function i(r) {
  return ["html", "body", "#document"].indexOf(o(r)) >= 0 ? r.ownerDocument.body : m(r) && e(r) ? r : i(t(r));
}
export {
  i as getScrollParent
};
