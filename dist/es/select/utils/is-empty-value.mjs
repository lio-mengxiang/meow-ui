function t(r, n) {
  return n ? !Array.isArray(r) || r.length === 0 : r == null;
}
export {
  t as isEmptyValue
};
