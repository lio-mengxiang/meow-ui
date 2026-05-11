function n(o) {
  const { overflow: e, overflowX: t, overflowY: l, display: r } = getComputedStyle(o);
  return /auto|scroll|overlay|hidden|clip/.test(e + l + t) && !["contents"].includes(r);
}
export {
  n as isScrollParent
};
