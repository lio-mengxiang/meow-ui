"use client";
import { useState as a, useEffect as l } from "react";
import { createPortal as i } from "react-dom";
import { getAttach as s } from "./utils/getAttach.mjs";
const p = (r) => {
  const { attach: t, children: n } = r, [e, o] = a(null);
  return l(() => {
    const c = s(t);
    o(c);
  }, [t]), e ? i(n, e) : null;
};
export {
  p as Portal
};
