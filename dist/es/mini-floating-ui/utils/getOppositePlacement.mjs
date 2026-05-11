const e = { left: "right", right: "left", bottom: "top", top: "bottom" };
function p(t) {
  return t.replace(/left|right|bottom|top/g, (o) => e[o]);
}
export {
  p as getOppositePlacement
};
