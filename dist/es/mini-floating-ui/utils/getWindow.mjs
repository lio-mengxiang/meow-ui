function i(t) {
  if (t == null)
    return window;
  if (t.toString() !== "[object Window]") {
    const { ownerDocument: n } = t;
    return n && n.defaultView || window;
  }
  return t;
}
export {
  i as default
};
