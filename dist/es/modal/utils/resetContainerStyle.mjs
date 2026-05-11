const u = ({ needResetContainerStyle: r, container: c, originContainerStyle: t }) => {
  if (r.current && c) {
    const e = t.current;
    Object.keys(e).forEach((s) => c.style[s] = e[s]);
  }
  r.current = !1, t.current = {};
};
export {
  u as resetContainerStyle
};
