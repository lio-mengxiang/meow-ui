"use client";
import l from "./utils/getLayoutRect.mjs";
import { INVALID_ELEMENT_ERROR as u } from "./constants.mjs";
import y from "./debounce.mjs";
import { isElement as E } from "./utils/isElement.mjs";
import { areValidElements as M } from "./utils/areValidElements.mjs";
import { getCompositeRect as g } from "./utils/getCompositeRect.mjs";
import { getOffsetParent as O } from "./utils/getOffsetParent.mjs";
import { listScrollParents as a } from "./utils/listScrollParents.mjs";
import { mergeByName as P } from "./utils/mergeByName.mjs";
import D from "./modifiers/popperOffsets.mjs";
import R from "./modifiers/offset.mjs";
import b from "./modifiers/flip.mjs";
import L from "./modifiers/computeStyles.mjs";
const N = [D, R, b, L], x = {
  placement: "bottom",
  modifiers: [],
  strategy: "absolute"
};
function k(i, n, p = {}) {
  let e = {
    placement: "bottom",
    orderedModifiers: [],
    options: { ...x, ...p },
    modifiersData: {},
    elements: {
      reference: i,
      popper: n
    },
    styles: {}
  }, f = !1;
  const r = {
    state: e,
    setOptions(t) {
      e.options = {
        ...e.options,
        ...t
      }, e.scrollParents = {
        reference: E(i) ? a(i) : [],
        popper: a(n)
      };
      const s = P([...N, ...e.options.modifiers]);
      return e.orderedModifiers = s, r.update();
    },
    // Sync update – it will always be executed, even if not necessary. This
    // is useful for low frequency updates where sync behavior simplifies the
    // logic.
    // For high frequency updates (e.g. `resize` and `scroll` events), always
    // prefer the async Popper#update method
    forceUpdate() {
      if (f)
        return;
      const { reference: t, popper: s } = e.elements;
      if (!M(t, s)) {
        console.error(u);
        return;
      }
      e.rects = {
        // getOffsetParent 在某些情况下，会强制设置为 window
        // reference, popper 到 reference 元素的距离，以及 reference 元素的宽度高度
        reference: g(t, O(s), e.options.strategy === "fixed"),
        popper: l(s)
      }, e.reset = !1, e.placement = e.options.placement, e.orderedModifiers.forEach(
        // eslint-disable-next-line no-return-assign
        (o) => e.modifiersData[o.name] = {
          ...o.data
        }
      );
      for (let o = 0; o < e.orderedModifiers.length; o++) {
        if (e.reset === !0) {
          e.reset = !1, o = -1;
          continue;
        }
        const { fn: m, options: d = {}, name: c } = e.orderedModifiers[o];
        typeof m == "function" && (e = m({ state: e, options: d, name: c, instance: r }) || e);
      }
    },
    // Async and optimistically optimized update – it will not be executed if
    // not necessary (debounced to run at most once-per-tick)
    update: y(
      () => new Promise((t) => {
        r.forceUpdate(), t(e);
      })
    ),
    destroy() {
      f = !0;
    }
  };
  return r.setOptions(p), r;
}
export {
  k as createPopper
};
