import { isElement as o } from "./isElement.mjs";
function e(n) {
  return ((o(n) ? n.ownerDocument : n.document) || window.document).documentElement;
}
export {
  e as getDocumentElement
};
