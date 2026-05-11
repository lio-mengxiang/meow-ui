import { getNodeName as t } from "./getNodeName.mjs";
function o(e) {
  return ["table", "td", "th"].indexOf(t(e)) >= 0;
}
export {
  o as isTableElement
};
