import { jsx as a } from "react/jsx-runtime";
import { forwardRef as p } from "react";
import { getSize as C } from "./utils/getSize.mjs";
const d = {
  size: "1em"
}, k = p(
  (r, o) => {
    const e = { ...d, ...r }, {
      className: t,
      size: s,
      style: n,
      children: l,
      useStrokeCurrentColor: c,
      useFillCurrentColor: i,
      ...f
    } = e, [m, u] = C(s);
    return (
      // biome-ignore lint/a11y/noSvgWithoutTitle: <explanation>
      /* @__PURE__ */ a(
        "svg",
        {
          ref: o,
          className: t,
          width: m,
          height: u,
          style: n,
          focusable: "false",
          stroke: c ? "currentColor" : "none",
          fill: i ? "currentColor" : "none",
          ...f,
          children: l
        }
      )
    );
  }
);
export {
  k as Icon
};
