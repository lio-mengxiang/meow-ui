function a({ props: e, context: d }) {
  const r = { ...e };
  return d.isCheckboxGroup && (r.checked = d.checkboxGroupValue.indexOf(e.value) !== -1, r.disabled = !!(d.disabled || e.disabled), r.readonly = !!(d.readonly || e.readonly)), r;
}
export {
  a as getMergeProps
};
