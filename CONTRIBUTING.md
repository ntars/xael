# 参与贡献 Xael

> 本文件解决什么问题：说明向 Xael 提交贡献的完整流程——环境准备、本地校验、分支与提交规范、PR 要求与行为准则。

## 1. 开发环境

- Node.js ≥ 18（`package.json` 未声明 engines；以 CI 与本机实测版本为准），npm。
- 克隆仓库后安装开发依赖（运行时零依赖）：

```sh
git clone https://github.com/ntars/xael.git
cd xael
npm install
npm run data      # 由 refs-texts/ 生成 public/data/
npm run dev       # 本地开发预览
```

## 2. 提交前必须跑的检查

```sh
npm test          # 单测 1640 项断言
npm run check     # 发布前自检 14 项（版本真源 / 断言数 / 引用 / 读法 / 不变量 / 产物 / 瘦包）
npm run accept    # 端到端验收 23 项
```

三项全部通过才可提交 PR；任何一项失败都先修复，不得只改断言数或绕过检查。

## 3. 分支与提交信息

- `main` 为唯一长期分支；功能与修复在短分支上完成，经 PR 合入。
- 提交信息遵循 Conventional Commits：`<type>(<scope>): <subject>`，常用 `feat`、`fix`、`docs`、`refactor`、`test`、`chore`。
- 一次提交只做一件事；不要在同一提交里混入无关格式化。

## 4. PR 要求

- 说明改动内容与关联 issue；界面改动附截图（可用 `docs/screenshots/` 存放参考图）。
- 更新受影响文档：`README.md`、`CHANGELOG.md`（新增条目写在 `[Unreleased]` 或对应版本节）、`docs/` 下相关说明。
- 数据管线或底本相关改动必须说明 `refs-texts/` 的来源与公版依据，并同步 `SOURCES.json` / `THIRD-PARTY.md`。
- 不提交 `dist/`、`node_modules/`、`.work/`、系统垃圾文件或任何密钥。
- PR 模板见 `.github/PULL_REQUEST_TEMPLATE.md`；Issue 使用 `.github/ISSUE_TEMPLATE/` 下的表单。

## 5. 行为准则

参与本项目即表示同意遵守 [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)。技术争议回到证据与文档；对事不对人。

## 6. 许可

提交贡献即表示你同意以 MIT 许可（见 [LICENSE](./LICENSE)）发布你的代码改动；底本正文属公版，其整理、标点与数字化成果的归属见 [THIRD-PARTY.md](./THIRD-PARTY.md)。

## 相关文件

- [README.md](./README.md) · [CHANGELOG.md](./CHANGELOG.md) · [SECURITY.md](./SECURITY.md)
- [docs/DESIGN.md](./docs/DESIGN.md) · [docs/ACCEPTANCE.md](./docs/ACCEPTANCE.md) · [docs/naming.md](./docs/naming.md)
