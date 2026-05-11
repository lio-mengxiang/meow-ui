import { getNodeName as t } from "./getNodeName.mjs";
import { getDocumentElement as o } from "./getDocumentElement.mjs";
function n(r) {
  return t(r) === "html" ? r : r.parentNode || // Fallback.
  o(r);
}
export {
  n as getParentNode
};
