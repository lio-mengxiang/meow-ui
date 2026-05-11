"use client";
import { useRef as t, useEffect as u } from "react";
function o(r) {
  const e = t(void 0);
  return u(() => {
    e.current = r;
  }), e.current;
}
export {
  o as usePrevious
};
