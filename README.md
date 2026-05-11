# Headless Ant Design Form

## 使用方式 / Usage

```bash
import { Form } from '@meow-kit/web-react';
import { Button, Checkbox, Input } from 'antd';
```

具体使用案例请参考网站 Form 组件部分。
For specific usage examples, please refer to the Form component section on the website.

兼容 90% 的 Ant Design Form 功能（可以从官网的 API 中对照 Ant Design Form 的 API 了解详情）。
It is compatible with 90% of the Ant Design Form features (you can refer to the official API documentation to compare it with the Ant Design Form API for details).

以下是测试报告:
Below is the test report:

总体来说: 测试覆盖率 88.53。详细测试报告清查 packages/react/coverage/index.html。
Overall: The test coverage is 88.53%. For the detailed test report, please check packages/react/coverage/index.html.

```bash
=============================== Coverage summary ===============================
Statements   : 88.53% ( 757/855 )
Branches     : 75.4% ( 374/496 )
Functions    : 91.7% ( 188/205 )
Lines        : 89.67% ( 747/833 )
```

## 源码 / Source Code

- [Form](packages/react/src/form)