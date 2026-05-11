function i(e, l) {
  let t = null;
  const n = (...o) => {
    t || (t = setTimeout(() => {
      t = null, e(...o);
    }, l));
  };
  return n.cancel = () => {
    t && (clearTimeout(t), t = null);
  }, n;
}
function u(e, l) {
  let t = 0;
  return (...o) => {
    const r = Date.now();
    r - t > l && (e(...o), t = r);
  };
}
export {
  u as leadingThrottle,
  i as trailingThrottle
};
