"use client";
import { jsx as r } from "react/jsx-runtime";
import { forwardRef as u } from "react";
import { AnchorContext as h } from "./context.mjs";
import { useStore as C } from "./store.mjs";
import { useComposedRefs as k } from "../hooks/use-composed-refs.mjs";
const y = u((o, e) => {
  const {
    scrollContainer: n,
    offset: t = 0,
    children: i,
    onChange: s,
    queryKey: c = "anchor-id",
    isCloseInitAnchor: p = !0,
    ...f
  } = o, { currentId: l, onLinkClick: m, wrapperRef: a, linkMap: d } = C({
    propScrollContainer: n,
    onChange: s,
    offset: t,
    queryKey: c,
    isCloseInitAnchor: p
  });
  return /* @__PURE__ */ r(
    h.Provider,
    {
      value: {
        currentId: l,
        linkMap: d,
        onLinkClick: m
      },
      children: /* @__PURE__ */ r("div", { ...f, ref: k(a, e), children: i })
    }
  );
});
export {
  y as Anchor
};
