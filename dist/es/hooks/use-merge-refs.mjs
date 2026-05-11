"use client";
import "react";
function o(n, r) {
  if (n != null) {
    if (typeof n == "function") {
      n(r);
      return;
    }
    try {
      n.current = r;
    } catch {
      throw new Error(`Cannot assign value '${r}' to ref '${n}'`);
    }
  }
}
function i(...n) {
  return (r) => {
    n.forEach((t) => {
      o(t, r);
    });
  };
}
export {
  o as assignRef,
  i as mergeRefs
};
