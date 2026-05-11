"use client";
import { jsx as l } from "react/jsx-runtime";
import { PaginationInnerContext as R } from "../pagination-inner-context.mjs";
import { usePaginationStore as j } from "../store/use-pagination-store.mjs";
import { usePagination as B } from "../hooks/use-pagination.mjs";
function T(i) {
  const {
    current: p,
    pageSize: g,
    total: a = 0,
    defaultCurrent: u,
    defaultPageSize: S,
    disabled: d,
    hideOnSinglePage: h,
    sizeOptions: o = [10, 20, 50],
    bufferSize: z = 2,
    onChange: f,
    onPageSizeChange: P,
    pageSizeChangeResetCurrent: n = !0,
    children: C,
    ...b
  } = i, { allPages: e, current: r, bufferSize: t, disabled: s, onPageNumberChange: c, pageSize: m, onPageSizeChange: O } = j(
    {
      total: a,
      pageSize: g,
      current: p,
      sizeOptions: o,
      defaultCurrent: u,
      defaultPageSize: S,
      disabled: d,
      bufferSize: z,
      onChange: f,
      pageSizeChangeResetCurrent: n,
      onPageSizeChange: P
    },
    i
  ), { pages: v, shouldShowFirst: w, shouldShowPrevEllipsis: x, shouldShowNextEllipsis: E, shouldShowLast: N } = B({
    allPages: e,
    current: r,
    bufferSize: t
  });
  return h && e <= 1 ? null : /* @__PURE__ */ l(
    R.Provider,
    {
      value: {
        allPages: e,
        current: r,
        bufferSize: t,
        disabled: s,
        onPageNumberChange: c,
        pageSize: m,
        onPageSizeChange: O,
        pageSizeChangeResetCurrent: n,
        total: a,
        pages: v,
        shouldShowFirst: w,
        shouldShowPrevEllipsis: x,
        shouldShowNextEllipsis: E,
        shouldShowLast: N,
        sizeOptions: o
      },
      children: /* @__PURE__ */ l("div", { "aria-label": "pagination", "aria-disabled": s, role: "navigation", ...b, children: C })
    }
  );
}
export {
  T as PaginationRoot
};
