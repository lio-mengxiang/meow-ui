function t(r) {
  return r.current && typeof r.current == "object" && "dom" in r.current ? r.current.dom : r.current;
}
export {
  t as getRefDom
};
