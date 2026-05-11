import { useMemo as d } from "react";
function w({ allPages: o, current: i, bufferSize: t = 2 }) {
  return d(() => {
    if (o === 0)
      return {
        pages: [],
        shouldShowFirst: !1,
        shouldShowLast: !1,
        shouldShowPrevEllipsis: !1,
        shouldShowNextEllipsis: !1
      };
    let s = i - t, h = i + t;
    s <= 3 && (s = 1, h = Math.max(h, 1 + t * 2)), h >= o - 2 && (h = o, s = Math.min(s, o - t * 2)), s < 1 && (s = 1), h > o && (h = o);
    const u = [];
    for (let p = s; p <= h; p++)
      u.push(p);
    return {
      pages: u,
      // 只有当 range 左边界 > 1 时，才显示首页按钮
      shouldShowFirst: s > 1,
      // 只有当 range 左边界 > 2 时，才显示省略号 (例如 1 ... 4)
      // 如果 left 是 2，则是 1 2 (无省略号)
      shouldShowPrevEllipsis: s > 2,
      shouldShowNextEllipsis: h < o - 1,
      shouldShowLast: h < o
    };
  }, [o, i, t]);
}
export {
  w as usePagination
};
