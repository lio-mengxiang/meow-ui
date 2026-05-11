const i = {
  initial: {
    scale: 0.96,
    opacity: 0
  },
  animate: {
    scale: 1,
    opacity: 1
  },
  exit: {
    scale: 0.96,
    opacity: 0
  }
}, a = {
  initial: {
    opacity: 0
  },
  animate: {
    opacity: 0.3
  },
  exit: {
    opacity: 0
  }
}, t = { duration: 0.1 }, o = { duration: 0.1 };
export {
  t as duration1,
  o as duration2,
  a as maskAnimation,
  i as modalAnimation
};
