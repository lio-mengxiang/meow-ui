import { tagCloseHandler as p } from "./tagCloseHandler.mjs";
function H({
  readOnly: o,
  item: e,
  disabled: l,
  index: n,
  renderTag: r,
  value: t,
  onRemove: s,
  setValue: c,
  onChange: a,
  labelInValue: u
}) {
  const { value: g, label: C } = e, f = !o && !l && !e.disabled;
  return r(
    {
      value: g,
      label: C,
      closable: f,
      onClose: (m) => {
        p({ item: e, index: n, event: m, onRemove: s, value: t, disabled: l, readOnly: o, setValue: c, onChange: a, labelInValue: u });
      },
      disabled: l,
      readOnly: o
    },
    n,
    t
  );
}
export {
  H as mergedRenderTag
};
