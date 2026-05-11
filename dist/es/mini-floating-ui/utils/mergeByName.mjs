function e(s) {
  const n = s.reduce((o, a) => {
    const t = o[a.name];
    return o[a.name] = t ? {
      ...t,
      ...a,
      options: { ...t.options, ...a.options },
      data: { ...t.data, ...a.data }
    } : a, o;
  }, {});
  return Object.keys(n).map((o) => n[o]);
}
export {
  e as mergeByName
};
