import { INPUT as e } from "../constants.mjs";
function r(t) {
  t.target.tagName !== e && t.preventDefault();
}
export {
  r as keepFocus
};
