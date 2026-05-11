function e(t, n) {
  const o = Math.floor(n / 2) - 1;
  return Math.min(Math.max(t, 0), o);
}
export {
  e as getBufferSize
};
