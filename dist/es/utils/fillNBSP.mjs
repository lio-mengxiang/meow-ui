import { isString as i } from "./is.mjs";
function t(e) {
  return i(e) ? e.replace(/(\s{2,})|(\s+)$/g, (r) => " ".repeat(r.length)) : e;
}
export {
  t as fillNBSP
};
