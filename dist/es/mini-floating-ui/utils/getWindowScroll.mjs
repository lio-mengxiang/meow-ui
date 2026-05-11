function e() {
  const o = window.pageXOffset, t = window.pageYOffset;
  return {
    scrollLeft: o,
    scrollTop: t
  };
}
export {
  e as getWindowScroll
};
