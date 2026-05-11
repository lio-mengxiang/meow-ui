const t = Object.prototype.toString;
function c(n) {
  return t.call(n) === "[object Array]";
}
function i(n) {
  return t.call(n) === "[object Object]";
}
function s(n) {
  return t.call(n) === "[object String]";
}
function f(n) {
  return t.call(n) === "[object Number]" && n === n;
}
function l(n) {
  return t.call(n) === "[object RegExp]";
}
function a(n) {
  return t.call(n) === "[object File]";
}
function b(n) {
  return t.call(n) === "[object Blob]";
}
function e(n) {
  return /^#[a-fA-F0-9]{3}$|#[a-fA-F0-9]{6}$/.test(n);
}
function u(n) {
  return /^rgb\((\s*\d+\s*,?){3}\)$/.test(n);
}
function o(n) {
  return /^rgba\((\s*\d+\s*,\s*){3}\s*\d(\.\d+)?\s*\)$/.test(n);
}
function d(n) {
  return e(n) || u(n) || o(n);
}
function g(n) {
  return n === void 0;
}
function p(n) {
  return n === null;
}
function y(n) {
  return n == null;
}
function j(n) {
  return typeof n == "function";
}
function O(n) {
  return i(n) && Object.keys(n).length === 0;
}
function m(n, r) {
  return n == null || n === !1 || typeof n == "string" && (r ? n.trim() === "" : n === "");
}
function x(n) {
  return n || n === 0;
}
function E(n) {
  return n === window;
}
function F(n) {
  return typeof n == "boolean";
}
export {
  c as isArray,
  b as isBlob,
  F as isBoolean,
  d as isColor,
  O as isEmptyObject,
  m as isEmptyReactNode,
  x as isExist,
  a as isFile,
  j as isFunction,
  p as isNull,
  y as isNullOrUndefined,
  f as isNumber,
  i as isObject,
  l as isRegExp,
  s as isString,
  g as isUndefined,
  E as isWindow
};
