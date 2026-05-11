"use client";
import { useRef as l, useEffect as w } from "react";
import { useStateWithPromise as h } from "../hooks/use-state-with-promise.mjs";
import { useEvent as v } from "../hooks/use-event.mjs";
import { trailingThrottle as k } from "../utils/throttle.mjs";
import { getContainer as R } from "./utils/getContainer.mjs";
import { setActiveLink as a } from "./utils/setActiveLink.mjs";
import { scrollIntoView as L } from "./utils/scrollIntoView.mjs";
import { getEleInViewport as M } from "./utils/getEleInViewport.mjs";
function W({
  propScrollContainer: p,
  onChange: u,
  offset: d,
  queryKey: E,
  isCloseInitAnchor: I
}) {
  const i = l(null), t = l(null), n = l(/* @__PURE__ */ new Map()), c = l(!1), [s, f] = h("");
  function S(r, e) {
    r.preventDefault(), a({
      targetId: e,
      linkMap: n,
      wrapperRef: i,
      currentId: s,
      setCurrentId: f,
      onChange: u
    }), L({ scrollContainer: t, targetId: e, offset: d, isScrolling: c });
  }
  const g = v(() => {
    if (c.current) return;
    const r = M({ linkMap: n, scrollContainer: t });
    r != null && r.id && a({
      targetId: r.id,
      linkMap: n,
      wrapperRef: i,
      currentId: s,
      setCurrentId: f,
      onChange: u
    });
  }), o = v(
    k(() => {
      g(), c.current = !1;
    }, 30)
  );
  return w(() => {
    var r;
    return t.current = R(p), (r = t.current) == null || r.addEventListener("scroll", o), () => {
      var e;
      (e = t.current) == null || e.removeEventListener("scroll", o);
    };
  }, [o, p]), w(() => {
    if (I) {
      o();
      return;
    }
    const r = new URL(window.location.href), m = new URLSearchParams(r.search).get(E);
    m && (a({
      targetId: m,
      linkMap: n,
      wrapperRef: i,
      currentId: s,
      setCurrentId: f,
      onChange: u
    }), L({ scrollContainer: t, targetId: m, offset: d, isScrolling: c }));
  }, []), {
    onScroll: o,
    currentId: s,
    onLinkClick: S,
    wrapperRef: i,
    linkMap: n
  };
}
export {
  W as useStore
};
