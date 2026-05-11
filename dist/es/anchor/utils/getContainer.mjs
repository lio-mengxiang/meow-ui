import { findNode as i } from "./findNode.mjs";
import { isString as r } from "../../utils/is.mjs";
function m(o) {
  return r(o) ? i(document, o) : o || window;
}
export {
  m as getContainer
};
