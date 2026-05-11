const x = (i) => {
  const { index: t, maxVisible: n, offset: a, expanded: s, direction: r } = i, e = r === "top-to-bottom", o = 80, d = (y) => y ? {
    y: e ? t * o : -t * o,
    scale: 1,
    opacity: 1
  } : t >= n ? {
    y: e ? (n - 1) * a : -(n - 1) * a,
    scale: 0.95 - (n - 1) * 0.05,
    opacity: 0
  } : {
    y: e ? t * a : -t * a,
    scale: 1 - t * 0.05,
    opacity: 1 - t * 0.1
  }, p = () => e ? -o : o, l = () => e ? -20 : 20;
  return {
    initial: {
      opacity: 0,
      scale: 1,
      y: p()
    },
    animate: {
      ...d(s)
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: l()
    }
  };
};
export {
  x as applyStackVariants
};
