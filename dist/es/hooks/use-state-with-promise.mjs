"use client";
import { useState as a, useEffect as r } from "react";
function v(l) {
  const [e, o] = a({
    value: l,
    resolve: (t) => {
    }
  });
  return r(() => {
    e.resolve(e.value);
  }, [e]), [
    e.value,
    (t) => new Promise((s) => {
      o((n) => {
        let u = t;
        return typeof t == "function" && (u = t(n.value)), {
          value: u,
          resolve: s
        };
      });
    })
  ];
}
export {
  v as useStateWithPromise
};
