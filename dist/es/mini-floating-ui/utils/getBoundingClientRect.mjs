function g(c) {
  const t = c.getBoundingClientRect(), n = t.left, e = t.top, o = t.width, i = t.height;
  return {
    width: o,
    height: i,
    top: e,
    right: n + o,
    bottom: e + i,
    left: n,
    x: n,
    y: e
  };
}
export {
  g as getBoundingClientRect
};
