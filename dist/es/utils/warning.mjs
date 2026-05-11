const n = (e, r, ...o) => {
  if (process.env.NODE_ENV !== 'production' && console && e)
    return console.error(
      `[@meow-kit/web-react]: ${r}`,
      o ? { detail: o } : void 0,
    );
};

export { n as warn };
