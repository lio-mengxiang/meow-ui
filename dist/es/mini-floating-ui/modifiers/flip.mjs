import { getBasePlacement as m } from "../utils/getBasePlacement.mjs";
import { getOppositePlacement as p } from "../utils/getOppositePlacement.mjs";
import { detectOverflow as x } from "../utils/detectOverflow.mjs";
function B(e) {
  return [p(e)];
}
function v({ state: e, options: i, name: l }) {
  var r;
  if ((r = e.modifiersData[l]) != null && r._skip)
    return;
  const { mainAxis: f = !0, boundary: P, rootBoundary: u } = i, t = e.options.placement, d = m(t) === t ? [p(t)] : B(t), c = [t, ...d], k = /* @__PURE__ */ new Map();
  let a = c[0];
  for (let o = 0; o < c.length; o++) {
    const n = c[o], b = m(n), g = x(e, {
      placement: n,
      boundary: P,
      rootBoundary: u
    }), s = [];
    if (f && s.push(g[b] <= 0), s.every((h) => h)) {
      a = n;
      break;
    }
    k.set(n, s);
  }
  e.placement !== a && (e.modifiersData[l]._skip = !0, e.placement = a, e.reset = !0);
}
const D = {
  name: "flip",
  fn: v,
  data: { _skip: !1 }
};
export {
  D as default
};
