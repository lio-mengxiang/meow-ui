function c(t, e) {
  const n = {
    ...t
  };
  return e.forEach((o) => {
    o in n && delete n[o];
  }), n;
}
export {
  c as omit
};
