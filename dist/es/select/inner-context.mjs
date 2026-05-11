"use client";
import { useContext as t, createContext as n } from "react";
const o = n(null), c = () => {
  const e = t(o);
  if (!e)
    throw new Error("Select components must be used within <Select.Root>");
  return e;
};
export {
  o as SelectInnerContext,
  c as useSelectInnerContext
};
