import { getAllPages as o } from "./getAllPages.mjs";
function f(r, n, t) {
  const e = o(r, n);
  return e < 1 ? 1 : t > e ? e : t;
}
export {
  f as getAdjustedCurrent
};
