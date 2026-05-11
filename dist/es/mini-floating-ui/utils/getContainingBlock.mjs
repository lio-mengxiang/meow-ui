import { getNodeName as n } from "./getNodeName.mjs";
import { getParentNode as t } from "./getParentNode.mjs";
import { isContainingBlock as r } from "./isContainingBlock.mjs";
import { isHTMLElement as i } from "./isHTMLElement.mjs";
function u(e) {
  let o = t(e);
  for (; i(o) && ["html", "body", "#document"].indexOf(n(o)) < 0; ) {
    if (r(o))
      return o;
    o = t(o);
  }
  return null;
}
export {
  u as getContainingBlock
};
