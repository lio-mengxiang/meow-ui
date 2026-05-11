import { isString as i, isArray as c, isObject as f } from "./is.mjs";
import { warn as a } from "./warning.mjs";
const u = (...r) => {
  const o = r.length;
  let t = [];
  for (let s = 0; s < o; s++) {
    const e = r[s];
    e && (i(e) ? t.push(e) : c(e) ? t = t.concat(e) : f(e) ? Object.keys(e).forEach((n) => {
      e[n] && t.push(n);
    }) : a(!0, "arguments must be one of string/array/object."));
  }
  return [...new Set(t)].join(" ");
};
export {
  u as cs
};
