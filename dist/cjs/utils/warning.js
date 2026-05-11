'use strict';
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
const n = (o, r, ...e) => {
  if (process.env.NODE_ENV !== 'production' && console && o)
    return console.error(
      `[@meow-kit/web-react]: ${r}`,
      e ? { detail: e } : void 0,
    );
};
exports.warn = n;
