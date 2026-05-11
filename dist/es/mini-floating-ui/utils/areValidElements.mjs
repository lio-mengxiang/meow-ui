function e(...t) {
  return !t.some((n) => !(n && typeof n.getBoundingClientRect == "function"));
}
export {
  e as areValidElements
};
