function t(n, d) {
  return {
    index: n.findIndex((i) => i.id === d)
  };
}
export {
  t as findToast
};
