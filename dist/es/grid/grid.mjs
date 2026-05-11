"use client";
import { jsx as s } from "react/jsx-runtime";
const A = ({
  className: o,
  columns: r = 12,
  rows: e,
  gap: a = "12px",
  columnGap: t,
  rowGap: i,
  height: g = "auto",
  minRowHeight: u = "20px",
  flow: x = "row",
  areas: p,
  justifyContent: d,
  alignContent: m,
  children: f
}) => {
  const l = {
    display: "grid",
    height: g,
    gridAutoFlow: x,
    gridAutoRows: `minmax(${u}, auto)`,
    gridTemplateColumns: typeof r == "number" ? `repeat(${r}, 1fr)` : r,
    ...e && {
      gridTemplateRows: typeof e == "number" ? `repeat(${e}, 1fr)` : e
    },
    gap: a,
    ...t && { columnGap: t },
    ...i && { rowGap: i },
    ...p && { gridTemplateAreas: p.map(($) => `"${$}"`).join(" ") },
    ...d && { justifyContent: d },
    ...m && { alignContent: m }
  };
  return /* @__PURE__ */ s("div", { className: o, style: l, children: f });
};
export {
  A as Grid
};
