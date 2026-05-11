const t = (o) => (o === void 0 && (o = window), o && (o === window ? Math.ceil(window.pageXOffset || window.scrollX) : o.scrollLeft) || 0);
export {
  t as getScrollLeft
};
