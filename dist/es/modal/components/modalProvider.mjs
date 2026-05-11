"use client";
import { jsx as m } from "react/jsx-runtime";
import { useSyncExternalStore as f, createElement as u } from "react";
import { Modal as a } from "./modal.mjs";
import { AnimatePresence as S } from "../../node_modules/.pnpm/framer-motion@12.38.0_react-dom@19.2.5_react@19.2.5__react@19.2.5/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs";
function v({
  store: t,
  maskCls: r,
  maskStyle: n,
  focusLock: c
}) {
  const i = f(t.subscribe, t.getState, t.getState);
  return /* @__PURE__ */ m(S, { children: i == null ? void 0 : i.map((e, o) => /* @__PURE__ */ u(
    a,
    {
      ...e,
      maskCls: r === void 0 ? e.maskCls : r,
      maskStyle: n === void 0 ? e.maskStyle : n,
      focusLock: c === void 0 ? e.focusLock : c,
      key: e.id,
      index: o
    }
  )) });
}
export {
  v as ModalProvider
};
