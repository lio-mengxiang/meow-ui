## 1.1.5

2026-05-05

### 🐛 问题修复

- 修复 `Form.useFormContext` 运行时导出为 `undefined` 的问题，改为正确绑定 `hooks/useContext` 默认导出。

### 📝 文档更新

- 增强 `Form` 组件测试体系，新增 `Form.Provider`、`Form.List`、`FormTips`、`useFormContext`、`ValidateError` 的分支测试，提升 headless 场景下回归保障能力。
