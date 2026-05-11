import { getBoundingClientRect as o } from "./getBoundingClientRect.mjs";
import { getDocumentElement as e } from "./getDocumentElement.mjs";
import { getWindowScroll as r } from "./getWindowScroll.mjs";
function m(t) {
  return o(e(t)).left + r().scrollLeft;
}
export {
  m as getWindowScrollBarX
};
