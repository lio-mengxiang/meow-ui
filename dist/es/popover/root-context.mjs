"use client";
import { createContext as t } from "react";
const p = t({
  getTriggerNode: (e) => e,
  triggerRef: { current: null },
  popperRef: { current: null },
  getPopupProps: () => ({}),
  setPopupElement: () => {
  },
  popupElement: null,
  isAnimated: { current: !1 }
});
export {
  p as PopupContext
};
