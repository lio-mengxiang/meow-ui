"use client";
import { jsx as t } from "react/jsx-runtime";
import { forwardRef as m, useContext as h } from "react";
import { SubMenuContext as s } from "./sub-menu-context.mjs";
import { AnimatePresence as a } from "../node_modules/.pnpm/framer-motion@12.38.0_react-dom@19.2.5_react@19.2.5__react@19.2.5/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs";
import { motion as r } from "../node_modules/.pnpm/framer-motion@12.38.0_react-dom@19.2.5_react@19.2.5__react@19.2.5/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs";
const f = {
  overflow: "hidden"
}, x = m(
  ({ children: i, customizeDivAnimate: e, ...o }, n) => {
    const { isOpen: d } = h(s);
    return /* @__PURE__ */ t(a, { children: d && (e ? /* @__PURE__ */ t(r.div, { ...e, children: /* @__PURE__ */ t("div", { ref: n, ...o, children: i }) }) : /* @__PURE__ */ t(
      r.div,
      {
        initial: { height: 0 },
        animate: { height: "auto" },
        transition: { duration: 0.2 },
        exit: { height: 0 },
        style: f,
        children: /* @__PURE__ */ t("div", { ref: n, ...o, children: i })
      }
    )) });
  }
);
export {
  x as VerticalSubMenuList
};
