import { getScrollBarWidth as d } from "./getScrollBarWidth.mjs";
const h = ({ container: t, needResetContainerStyle: o, originContainerStyle: l }) => {
  if (t && t.style.overflow !== "hidden") {
    const e = t.style;
    o.current = !0;
    const r = d(t);
    r && (l.current.width = e.width, t.style.width = `calc(${t.style.width || "100%"} - ${r}px)`), l.current.overflow = e.overflow, t.style.overflow = "hidden";
  }
};
export {
  h as setContainerStyle
};
