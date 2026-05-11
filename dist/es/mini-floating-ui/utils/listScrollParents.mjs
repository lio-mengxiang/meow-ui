import { getParentNode as a } from "./getParentNode.mjs";
import { getScrollParent as l } from "./getScrollParent.mjs";
import { isScrollParent as m } from "./isScrollParent.mjs";
import p from "./getWindow.mjs";
function d(t, s = []) {
  var i;
  const o = l(t), r = o === ((i = t.ownerDocument) == null ? void 0 : i.body), n = p(o), c = r ? [n].concat(n.visualViewport || [], m(o) ? o : []) : o, e = s.concat(c);
  return r ? e : e.concat(d(a(c)));
}
export {
  d as listScrollParents
};
