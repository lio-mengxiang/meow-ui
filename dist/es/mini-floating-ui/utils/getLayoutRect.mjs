import { getBoundingClientRect as e } from "./getBoundingClientRect.mjs";
function f(t) {
  const o = e(t);
  return {
    x: t.offsetLeft,
    y: t.offsetTop,
    width: o.width,
    height: o.height
  };
}
export {
  f as default
};
