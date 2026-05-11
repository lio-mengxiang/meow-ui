function n({
  visibleTimer: t,
  delay: e,
  callback: u
}) {
  e ? (clearTimeout(t.current), t.current = setTimeout(u, e)) : u();
}
export {
  n as callFuncWithDelay
};
