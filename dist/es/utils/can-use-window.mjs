function n() {
  var e;
  return typeof window < "u" && !!((e = window.document) != null && e.createElement);
}
export {
  n as canUseDom
};
