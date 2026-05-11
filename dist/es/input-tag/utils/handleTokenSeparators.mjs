import { valueChangeHandler as h } from "./valueChangeHandler.mjs";
import { ADD as w } from "../constants.mjs";
import { isArray as d, isFunction as g } from "../../utils/is.mjs";
async function A({
  str: r,
  refTSLastSeparateTriggered: t,
  tokenSeparators: i,
  validate: o,
  value: e,
  disabled: u,
  readOnly: c,
  setValue: f,
  onChange: m,
  labelInValue: p
}) {
  if (t.current = null, d(i) && i.length) {
    const s = r.split(new RegExp(`[${i.join("")}]`));
    if (s.length > 1) {
      t.current = Date.now();
      const l = [];
      await Promise.all(
        s.map(async (n) => {
          const a = n ? g(o) ? await o(n, e) : !0 : !1;
          a && l.push({
            value: a === !0 ? n : a,
            label: n
          });
        })
      ), l.length && h({ disabled: u, readOnly: c, setValue: f, value: e.concat(l), onChange: m, labelInValue: p, reason: w });
    }
  }
}
export {
  A as handleTokenSeparators
};
