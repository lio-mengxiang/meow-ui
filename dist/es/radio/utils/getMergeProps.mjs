function l({ props: e, context: d }) {
  const a = { ...e };
  return d.group && (a.checked = d.value === e.value, a.disabled = !!(d.disabled || e.disabled), a.readonly = !!(d.readonly || e.readonly)), a;
}
export {
  l as getMergeProps
};
