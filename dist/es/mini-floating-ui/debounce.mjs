function o(n) {
  let e;
  return () => (e || (e = new Promise((r) => {
    Promise.resolve().then(() => {
      e = void 0, r(n());
    });
  })), e);
}
export {
  o as default
};
