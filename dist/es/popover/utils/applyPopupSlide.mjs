const i = {
  duration: 0.2
};
function o(t) {
  if (t === "top" || t === "top-end" || t === "top-start")
    return {
      initial: {
        opacity: 0
      },
      animate: {
        opacity: 1,
        transition: i
      },
      exit: {
        opacity: 0,
        transition: i
      }
    };
  if (t === "bottom" || t === "bottom-end" || t === "bottom-start")
    return {
      initial: {
        opacity: 0
      },
      animate: {
        opacity: 1,
        transition: i
      },
      exit: {
        opacity: 0,
        transition: i
      }
    };
  if (t === "left" || t === "left-end" || t === "left-start")
    return {
      initial: {
        opacity: 0
      },
      animate: {
        opacity: 1,
        transition: i
      },
      exit: {
        opacity: 0,
        transition: i
      }
    };
  if (t === "right" || t === "right-end" || t === "right-start")
    return {
      initial: {
        opacity: 0
      },
      animate: {
        opacity: 1,
        transition: i
      },
      exit: {
        opacity: 0,
        transition: i
      }
    };
}
export {
  o as applyPopupSlide
};
