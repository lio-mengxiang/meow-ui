import { left as b, right as u, bottom as d, top as l, end as w, start as k } from "../constants.mjs";
import { getMainAxisFromPlacement as c } from "./getMainAxisFromPlacement.mjs";
import { getBasePlacement as p } from "./getBasePlacement.mjs";
import { getVariation as n } from "./getVariation.mjs";
function F({
  reference: t,
  element: i,
  placement: a
}) {
  const x = a ? p(a) : null, g = a ? n(a) : null, m = t.x + t.width / 2 - i.width / 2, y = t.y + t.height / 2 - i.height / 2;
  let o;
  switch (x) {
    case l:
      o = {
        x: m,
        y: t.y - i.height
      };
      break;
    case d:
      o = {
        x: m,
        y: t.y + t.height
      };
      break;
    case u:
      o = {
        x: t.x + t.width,
        y
      };
      break;
    case b:
      o = {
        x: t.x - i.width,
        y
      };
      break;
    default:
      o = {
        x: t.x,
        y: t.y
      };
  }
  const s = x ? c(x) : null;
  if (s !== null) {
    const h = s === "y" ? "height" : "width";
    switch (g) {
      case k:
        o[s] = o[s] - (t[h] / 2 - i[h] / 2);
        break;
      case w:
        o[s] = o[s] + (t[h] / 2 - i[h] / 2);
        break;
    }
  }
  return o;
}
export {
  F as computeOffsets
};
