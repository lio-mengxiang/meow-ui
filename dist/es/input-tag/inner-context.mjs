"use client";
import { createContext as n, useContext as e } from "react";
const o = n(null), u = () => {
  const t = e(o);
  if (!t)
    throw new Error("InputTag components must be used within <InputTag.Root>");
  return t;
};
export {
  o as InputTagInnerContext,
  u as useInputInnerTagContext
};
