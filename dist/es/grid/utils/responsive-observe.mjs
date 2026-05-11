const c = ["xxxl", "xxl", "xl", "lg", "md", "sm", "xs"], r = {
  xs: "(max-width: 575px)",
  sm: "(min-width: 576px)",
  md: "(min-width: 768px)",
  lg: "(min-width: 992px)",
  xl: "(min-width: 1200px)",
  xxl: "(min-width: 1600px)",
  xxxl: "(min-width: 2000px)"
};
let i = [], a = -1, n = {};
const d = {
  matchHandlers: {},
  dispatch(e, t) {
    return n = e, i.length < 1 ? !1 : (i.forEach((s) => {
      s.func(n, t);
    }), !0);
  },
  subscribe(e) {
    i.length === 0 && this.register();
    const t = (++a).toString();
    return i.push({
      token: t,
      func: e
    }), e(n, null), t;
  },
  unsubscribe(e) {
    i = i.filter((t) => t.token !== e), i.length === 0 && this.unregister();
  },
  unregister() {
    Object.keys(r).forEach((e) => {
      const t = r[e], s = this.matchHandlers[t];
      s && s.mql && s.listener && s.mql.removeListener(s.listener);
    });
  },
  register() {
    Object.keys(r).forEach((e) => {
      const t = r[e], s = ({ matches: h }) => {
        this.dispatch(
          {
            ...n,
            [e]: h
          },
          e
        );
      }, l = window.matchMedia(t);
      l.addListener(s), this.matchHandlers[t] = {
        mql: l,
        listener: s
      }, s(l);
    });
  }
};
export {
  d as default,
  c as responsiveArray,
  r as responsiveMap
};
