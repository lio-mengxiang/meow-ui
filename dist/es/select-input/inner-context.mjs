"use client";
import { useContext as e, createContext as n } from "react";
const o = n(null), c = () => {
  const t = e(o);
  if (!t)
    throw new Error("Select components must be used within <Select.Root>");
  return t;
};
export {
  o as SelectInputInnerContext,
  c as useSelectInnerContext
};
