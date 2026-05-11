const i = (o) => (o === void 0 && (o = window), o && (o === window ? Math.ceil(window.pageYOffset) : o.scrollTop) || 0);
export {
  i as getScrollTop
};
