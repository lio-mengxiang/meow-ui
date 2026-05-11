"use client";
import { useContext as t, createContext as o } from "react";
const e = o(null), r = () => {
  const n = t(e);
  if (!n)
    throw new Error("Pagination components must be used within <Pagination.Root>");
  return n;
};
export {
  e as PaginationInnerContext,
  r as usePaginationInnerContext
};
