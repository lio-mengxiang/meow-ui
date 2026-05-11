import { findById as d } from "./findById.mjs";
function n(o, r) {
  var t;
  return (t = d(o, r)) == null ? void 0 : t.id;
}
export {
  n as getToastId
};
