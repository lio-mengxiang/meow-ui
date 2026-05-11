function n(e, r) {
  try {
    return e.querySelector(r);
  } catch {
    return null;
  }
}
export {
  n as findNode
};
