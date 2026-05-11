function b(d, f, { signal: l, edges: e } = {}) {
  let u, t = null;
  const s = e != null && e.includes("leading"), m = e == null || e.includes("trailing"), o = () => {
    t !== null && (d.apply(u, t), u = void 0, t = null);
  }, T = () => {
    m && o(), c();
  };
  let n = null;
  const a = () => {
    n != null && clearTimeout(n), n = setTimeout(() => {
      n = null, T();
    }, f);
  }, r = () => {
    n !== null && (clearTimeout(n), n = null);
  }, c = () => {
    r(), u = void 0, t = null;
  }, h = () => {
    r(), o();
  }, i = function(...p) {
    if (l != null && l.aborted)
      return;
    u = this, t = p;
    const v = n == null;
    a(), s && v && o();
  };
  return i.cancel = c, i.flush = h, l == null || l.addEventListener("abort", c, { once: !0 }), i;
}
export {
  b as debounce
};
