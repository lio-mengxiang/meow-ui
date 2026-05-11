const n = (o, t) => {
  if (!o.getClientRects().length) return 0;
  const e = o.getBoundingClientRect();
  return e.width || e.height ? !t || t === window ? (t = o.ownerDocument.documentElement, e.top - t.clientTop) : e.top - t.getBoundingClientRect().top : e.top;
};
export {
  n as getOffsetTop
};
