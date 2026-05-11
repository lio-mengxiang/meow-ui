const f = (a) => JSON.stringify({
  code: a.code,
  ctrl: !!a.ctrl,
  shift: !!a.shift,
  alt: !!a.alt,
  meta: !!a.meta
});
function i(a) {
  const r = {};
  return a.forEach((t, c) => {
    c = typeof c == "number" ? { code: c } : c, r[f(c)] = t;
  }), (t) => {
    const c = f({
      code: t.keyCode || t.which,
      ctrl: !!t.ctrlKey,
      shift: !!t.shiftKey,
      alt: !!t.altKey,
      meta: !!t.metaKey
    }), o = r[c];
    o && (t.stopPropagation(), o(t) === !1 && t.preventDefault());
  };
}
export {
  i as getHotkeyHandler
};
