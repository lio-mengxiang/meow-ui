"use client";
import { jsx as f } from "react/jsx-runtime";
import { useResponsiveState as i } from "./hooks/useResponsiveState.mjs";
const w = ({
  className: r,
  width: s = 1,
  height: o = 1,
  defaultWidth: l = 1,
  defaultHeight: d = 1,
  top: t,
  left: n,
  middle: c,
  center: p,
  area: e,
  children: a
}) => {
  const g = i(s, l), m = i(o, d), u = {
    height: "100%",
    minWidth: 0,
    gridColumnEnd: `span ${g}`,
    gridRowEnd: `span ${m}`,
    ...n && { gridColumnStart: n },
    ...t && { gridRowStart: t },
    ...p && { textAlign: "center" },
    ...e && { gridArea: e },
    ...c && {
      display: "inline-flex",
      flexFlow: "column wrap",
      justifyContent: "center",
      justifySelf: "stretch"
    }
  };
  return /* @__PURE__ */ f("div", { className: r, style: u, children: a });
};
export {
  w as Cell
};
