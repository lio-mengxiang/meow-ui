# @ai-ui/react 代理指南 (AGENTS.md)

作为处理此项目的 AI 助手，请遵循以下规范和约定。

## 1. 目录结构规范

所有源代码应直接存放在 `src` 目录下（每个子文件夹代表一个组件），并遵循以下层级结构：

```text
src/
├── component-name/      # 具体组件文件夹 (kebab-case)
│   ├── index.ts         # 组件入口，负责导出
│   ├── component.tsx    # 组件核心实现
│   ├── hooks/           # 组件私有 Hooks
│   ├── utils/           # 组件私有工具函数
│   ├── interface/       # 接口和类型定义
│   ├── __tests__/       # 单元测试目录
│   │   └── component.test.tsx
│   └── __changelog__/   # 组件级别的变更日志
│       ├── index.zh-CN.md
│       └── index.en-US.md
└── index.ts             # 库的总入口，导出所有组件
```

## 2. 代码开发约定

- **组件导出**: 统一在 `src/index.ts` 中进行二次导出，确保用户可以从顶级包路径引入。
- **命名规范**: 
  - 组件文件夹、组件文件、Hooks 文件及工具函数文件均使用 `kebab-case` (横杠分割)。
  - Hook 文件建议以 `use-` 开头。
  - 测试文件后缀统一为 `.test.tsx` 或 `.test.ts`。
- **类型安全**: 接口定义应放在组件目录下的 `interface/` 文件夹内。
- **样式**: 不使用独立的 `styles.ts` 文件，建议使用内联样式或 CSS-in-JS/Tailwind（视具体项目而定）。

## 3. 测试与校验规范

- **单测优先**: 新增组件或核心逻辑时，必须在组件目录下的 `__tests__/` 编写测试。
- **Biome 检查**: 提交代码前确保通过 `pnpm lint`。

## 4. 变更日志 (Changelog) 格式规范

- 所有的变更都应记录在对应组件的 `__changelog__` 目录下。
- **强制要求**: 使用 `changelog-manager` skill 来生成和维护变更日志，确保符合中英文双语规范及 SemVer 格式。
- 使用 `changeset` 管理发布版本的版本号。
