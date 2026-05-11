import * as t from "react";
function a(r) {
  const e = t.useRef(!1);
  e.current === !1 && (r(), e.current = !0);
}
export {
  a as useCreate
};
