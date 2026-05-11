import { getDocumentElement as c } from "./getDocumentElement.mjs";
import { isSafari as m } from "./isSafari.mjs";
function w(l, h) {
  const e = c(l), { visualViewport: t } = window;
  let i = e.clientWidth, o = e.clientHeight, f = 0, n = 0;
  if (t) {
    i = t.width, o = t.height;
    const r = m();
    (r || !r && h === "fixed") && (f = t.offsetLeft, n = t.offsetTop);
  }
  return {
    width: i,
    height: o,
    x: f,
    y: n
  };
}
export {
  w as getViewportRect
};
