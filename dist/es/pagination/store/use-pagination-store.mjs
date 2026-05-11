"use client";
import { useEffect as d } from "react";
import { DEFAULT_CURRENT as T } from "../constants.mjs";
import { useMergeValue as m } from "../../hooks/use-merge-value.mjs";
import { getAdjustPageSize as p } from "../utils/getAdjustPageSize.mjs";
import { getAdjustedCurrent as V } from "../utils/getAdjustedCurrent.mjs";
import { getBufferSize as h } from "../utils/getBufferSize.mjs";
import { getAllPages as A } from "../utils/getAllPages.mjs";
function L(u, o) {
  const {
    total: C,
    pageSize: P,
    sizeOptions: a,
    defaultPageSize: b,
    disabled: j,
    onChange: n,
    bufferSize: E,
    pageSizeChangeResetCurrent: g,
    onPageSizeChange: s
  } = u, [t, c] = m(T, {
    defaultValue: u.defaultCurrent,
    value: u.current
  }), [i, S] = m(p(a), {
    defaultValue: b,
    value: P
  }), f = C, z = A(i, f), R = h(E, z);
  return d(() => {
    Array.isArray(a) && !a.includes(i) && !("pageSize" in u) && S(p(a));
  }, [a]), d(() => {
    const e = V(i, f, t);
    e !== t && !("current" in u) && c(e);
  }, [f, t, i]), { allPages: z, current: t, setCurrent: c, disabled: j, bufferSize: R, onPageNumberChange: (e) => {
    "current" in o || c(e), n == null || n(e, i);
  }, pageSize: i, onPageSizeChange: (e) => {
    const l = A(e, f), r = {
      pageSize: e
    };
    g ? r.current = 1 : r.current = t > l ? l : t, console.log("d ", !("pageSize" in o), !("current" in o)), "pageSize" in o || S(r.pageSize), !("current" in o) && t !== r.current && c(r.current), s == null || s(e, r.current), n == null || n(g ? 1 : r.current, e);
  } };
}
export {
  L as usePaginationStore
};
