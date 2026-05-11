"use client";
import { useContext as e, createContext as o } from "react";
const n = o(null), r = () => {
  const t = e(n);
  if (!t)
    throw new Error("Select components must be used within <Select.Root>");
  return t;
};
export {
  n as SelectContext,
  r as useSelectContext
};
