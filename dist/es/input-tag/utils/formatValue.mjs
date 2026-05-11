import { isArray as r, isObject as u } from "../../utils/is.mjs";
function e(a) {
  return r(a) ? a.map((l) => u(l) ? {
    ...l,
    label: "label" in l ? l.label : l.value,
    value: l.value,
    closable: l.disabled
  } : {
    label: l,
    value: l
  }) : [];
}
export {
  e as formatValue
};
