"use client";
import { useEffect as i } from "react";
function t(r, e) {
  i(() => {
    if (!r)
      return;
    const s = new ResizeObserver((o) => {
      e(r, o[0]);
    });
    return s.observe(r), () => {
      s.disconnect();
    };
  }, [r, e]);
}
export {
  t as useResizeObserver
};
