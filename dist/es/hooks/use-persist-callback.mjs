"use client";
import { useRef as u, useCallback as c } from "react";
function s(e) {
  const r = u(e);
  return r.current = e, c(
    ((...t) => r.current(...t)),
    []
  );
}
export {
  s as usePersistCallback
};
