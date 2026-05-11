function o(t) {
  return {
    ...t,
    left: t.x,
    top: t.y,
    right: t.x + t.width,
    bottom: t.y + t.height
  };
}
export {
  o as rectToClientRect
};
