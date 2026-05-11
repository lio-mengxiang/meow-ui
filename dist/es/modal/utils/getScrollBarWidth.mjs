const d = (t) => t.tagName === "BODY" ? window.innerWidth - (document.body.clientWidth || document.documentElement.clientWidth) : t.offsetWidth - t.clientWidth;
export {
  d as getScrollBarWidth
};
