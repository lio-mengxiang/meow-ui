"use client";
import { jsx as g } from "react/jsx-runtime";
import { useMemo as S } from "react";
import { InputTag as v } from "../input-tag/index.mjs";
import { useSelectInnerContext as I } from "./inner-context.mjs";
import { usePersistCallback as h } from "../hooks/use-persist-callback.mjs";
const y = ({ children: a, className: s, dataVisible: l }) => {
  const { inputValue: u, onRemoveCheckedItem: r, readOnly: i, disabled: m, maxTagCount: p, refInput: c, showSearch: d, renderText: b, value: o } = I(), n = h(b), f = (e) => {
    const t = n(e);
    return { value: e, label: t.text, disabled: t.disabled };
  }, x = S(() => o.map((e) => f(e)), [o, n]);
  return /* @__PURE__ */ g(
    v.Root,
    {
      "data-visible": l,
      disabled: m,
      readOnly: i,
      disableInput: !d,
      value: x,
      inputValue: u,
      maxTagCount: p,
      ref: c,
      className: s,
      onRemove: (e, t, T) => {
        r == null || r(e, t, T);
      },
      children: a
    }
  );
};
export {
  y as SelectMultiRoot
};
