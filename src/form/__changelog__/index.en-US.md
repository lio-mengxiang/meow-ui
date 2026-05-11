## 1.1.5

2026-05-05

### 🐛 Bug Fixes

- Fix the runtime issue where `Form.useFormContext` was `undefined` by correctly wiring the default export from `hooks/useContext`.

### 📝 Documentation

- Expand the `Form` test suite with branch-focused coverage for `Form.Provider`, `Form.List`, `FormTips`, `useFormContext`, and `ValidateError` to improve regression safety for headless usage.
