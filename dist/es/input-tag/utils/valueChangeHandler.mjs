function l({ disabled: f, readOnly: i, setValue: p, value: r, onChange: t, labelInValue: u, reason: c }) {
  f || i || (p(r), t == null || t(u ? r : r.map((d) => d.value), c));
}
export {
  l as valueChangeHandler
};
