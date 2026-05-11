function n({ targetId: i, linkMap: u, wrapperRef: s, currentId: f, setCurrentId: e, onChange: c }) {
  if (!i || !s.current) return;
  u.current.get(i) && i !== f && e(i).then(() => {
    c == null || c(i, f);
  });
}
export {
  n as setActiveLink
};
