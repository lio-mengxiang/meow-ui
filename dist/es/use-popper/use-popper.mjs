import { useRef as p, useState as S, useMemo as c, useEffect as u } from "react";
import * as D from "react-dom";
import { createPopper as k } from "../mini-floating-ui/createPopper.mjs";
import { fromEntries as O } from "./utils/fromEntries.mjs";
const R = (r, f, n) => {
  const l = p(null), e = p(null), t = {
    placement: n.placement || "bottom",
    strategy: n.strategy || "absolute",
    offsetSkidding: n.offsetSkidding || 0,
    offsetDistance: n.offsetDistance || 0
  }, [d, m] = S({
    styles: {
      popper: {
        position: t.strategy,
        left: "0",
        top: "0"
      }
    }
  }), y = c(
    () => ({
      name: "updateState",
      fn: ({ state: s }) => {
        const o = Object.keys(s.elements);
        D.flushSync(() => {
          m({
            styles: O(o.map((i) => [i, s.styles[i] || {}]))
          });
        });
      }
    }),
    []
  ), g = c(
    () => ({
      name: "offset",
      options: {
        offset: [t.offsetSkidding, t.offsetDistance]
      }
    }),
    [t.offsetSkidding, t.offsetDistance]
  ), a = c(() => {
    const s = {
      placement: t.placement,
      strategy: t.strategy,
      modifiers: [g, y],
      offsetSkidding: t.offsetSkidding,
      offsetDistance: t.offsetDistance
    };
    return l.current = s, s;
  }, [t.placement, t.strategy, t.offsetSkidding, t.offsetDistance]);
  return u(() => {
    e.current && e.current.setOptions(a);
  }, [a]), u(() => {
    if (r == null || f == null)
      return;
    const o = k(r, f, a);
    return e.current = o, () => {
      o.destroy(), e.current = null;
    };
  }, [r, f]), {
    state: e.current ? e.current.state : null,
    styles: d.styles,
    update: e.current ? e.current.update : null,
    forceUpdate: e.current ? e.current.forceUpdate : null
  };
};
export {
  R as usePopper
};
