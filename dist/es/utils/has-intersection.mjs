function f(e, t) {
  if (!Array.isArray(e) || !Array.isArray(t))
    return !1;
  e.length > t.length && ([e, t] = [t, e]);
  const n = new Set(e);
  for (const s of t)
    if (n.has(s))
      return !0;
  return !1;
}
export {
  f as hasIntersection
};
