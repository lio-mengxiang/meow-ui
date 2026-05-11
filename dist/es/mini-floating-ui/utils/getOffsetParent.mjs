import { getContainingBlock as n } from "./getContainingBlock.mjs";
import { getNodeName as e } from "./getNodeName.mjs";
import { getTrueOffsetParent as r } from "./getTrueOffsetParent.mjs";
import m from "./getWindow.mjs";
import { isContainingBlock as f } from "./isContainingBlock.mjs";
import { isTableElement as p } from "./isTableElement.mjs";
function u(o) {
  const i = m(o);
  let t = r(o);
  for (; t && p(t) && getComputedStyle(t).position === "static"; )
    t = r(t);
  return t && (e(t) === "html" || e(t) === "body" && getComputedStyle(t).position === "static" && !f(t)) ? i : t || n(o) || i;
}
export {
  u as getOffsetParent
};
