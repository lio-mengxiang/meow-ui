const d = (e) => {
  if (!e)
    return {};
  const o = window.getComputedStyle(e);
  return [
    "font",
    "letterSpacing",
    "overflow",
    "tabSize",
    "textIndent",
    "textTransform",
    "whiteSpace",
    "wordBreak",
    "wordSpacing",
    "paddingLeft",
    "paddingRight",
    "borderLeft",
    "borderRight",
    "boxSizing"
  ].reduce((t, r) => (t[r] = o[r], t), {});
};
export {
  d as getStyleFromInput
};
