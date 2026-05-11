"use client";
import { jsx as r, Fragment as a, jsxs as b } from "react/jsx-runtime";
import { useSelectInnerContext as w } from "./inner-context.mjs";
import { SearchStatusEnum as x } from "./select-input-root.mjs";
import { InputComponent as I } from "../input/input.mjs";
import { fillNBSP as g } from "../utils/fillNBSP.mjs";
const H = ({ className: p }) => {
  const {
    inputValue: u,
    isEmptyValue: d,
    placeholder: o,
    readOnly: c,
    disabled: m,
    searchStatus: h,
    mergedFocused: f,
    canFocusInput: l,
    inputEventHandlers: S,
    refInput: y,
    value: i = [],
    renderText: v
  } = w(), e = i !== void 0 ? v(i).text : "";
  return /* @__PURE__ */ r(a, { children: (() => {
    let t;
    switch (h) {
      case x.SEARCHING:
        t = u || "";
        break;
      default:
        t = e;
        break;
    }
    const n = !!(f && l || d), s = l ? {
      ...S,
      style: { width: "100%", pointerEvents: "none", outline: "none", backgroundColor: "transparent" },
      // 搜索态输入文字时的值，focus 的时候的值，如果没选中值，inputValue 是空（每次 focus都是新的开始），所以会显示 placeholder
      // 如果选中值，inputValue 是空（每次 focus都是新的开始），所以会显示 placeholder
      // 只有选中后，输入值，才会更新 value
      value: n && typeof t != "object" ? t : "",
      // 负责搜索态，focus 的时候的值，如果已经选中了值，就显示选中的值，如果没选中，就本来的 placeholder
      placeholder: (e || e === 0) && typeof e != "object" ? e : o
    } : {
      tabIndex: -1,
      style: {
        pointerEvents: "none",
        width: "100%",
        outline: "none",
        backgroundColor: "transparent"
      },
      value: "",
      // 负责非搜索态，显示 placeholder
      placeholder: o
    };
    return /* @__PURE__ */ b(a, { children: [
      /* @__PURE__ */ r(
        I,
        {
          ...s,
          className: p,
          ref: y,
          readOnly: c,
          disabled: m,
          style: n ? s.style : { opacity: 0, position: "absolute", zIndex: -1 }
        }
      ),
      /* @__PURE__ */ r(
        "div",
        {
          style: n ? { display: "none" } : { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", width: "100%" },
          children: g(e)
        }
      )
    ] });
  })() });
};
export {
  H as SelectSingleInput
};
