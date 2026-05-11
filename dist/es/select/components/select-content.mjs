"use client";
import { jsx as n } from "react/jsx-runtime";
import { Popover as m } from "../../popover/index.mjs";
import { useSelectInnerContext as f } from "../inner-context.mjs";
function a({ className: r, attach: i, children: u, style: d, wrapperClassName: s }) {
  const { hotkeyHandler: c, refSelectView: o, setValueActive: l } = f();
  return /* @__PURE__ */ n(
    m.Content,
    {
      attach: i,
      getStyle: () => {
        var e, t;
        return { width: (t = (e = o == null ? void 0 : o.current) == null ? void 0 : e.dom) == null ? void 0 : t.offsetWidth, boxSizing: "border-box" };
      },
      wrapperClassName: s,
      children: /* @__PURE__ */ n(
        "div",
        {
          className: r,
          style: d,
          onKeyDown: c,
          onMouseDown: (e) => {
            e.preventDefault();
          },
          onMouseLeave: () => l(void 0),
          children: u
        }
      )
    }
  );
}
export {
  a as SelectContent
};
