function o(n) {
  let e;
  return typeof n == "string" ? (e = document.querySelector(n), e) : typeof n == "object" && n instanceof window.HTMLElement ? (e = n, e) : (e == null ? void 0 : e.nodeType) === 1 ? e : document.body;
}
export {
  o as getAttach
};
