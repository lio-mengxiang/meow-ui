const s = "top", o = "bottom", n = "right", r = "left", c = "start", i = "end", a = "clippingParents", l = "popper", d = "reference", m = "viewport", p = ["top", o, n, r], f = [...p].reduce(
  (t, e) => t.concat([e, `${e}-${c}`, `${e}-end`]),
  []
), g = "Popper: Invalid reference or popper argument provided. They must be either a DOM element or virtual element.";
export {
  g as INVALID_ELEMENT_ERROR,
  p as basePlacements,
  o as bottom,
  a as clippingParents,
  i as end,
  r as left,
  f as placements,
  l as popper,
  d as reference,
  n as right,
  c as start,
  s as top,
  m as viewport
};
