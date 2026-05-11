"use client";
import { useRef as u, useCallback as o } from "react";
function s(t) {
  const e = u(null);
  return e.current = t, o(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ((...r) => {
      var n;
      return (n = e.current) == null ? void 0 : n.call(e, ...r);
    }),
    []
  );
}
export {
  s as useEvent
};
