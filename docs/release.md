# Xael 发布流程

> 本文件解决这个问题：定义 Xael 的版本号规则、标签格式、变更日志规则、发布前检查、发布步骤与回滚办法。

## 1. 版本规则

- 版本号真源是 `package.json` 的 `version`，三段纯数字（如 `1.1.0`），不带 `v` 前缀。
- 预发布版本使用 `-alpha.N` / `-beta.N` / `-rc.N`，不写入正式发布序列。
- 语义化版本：破坏性变更 → 主版本，新功能 → 次版本，修复 → 修订号。
- `npm run check` 第 ① 项校验 `package.json` / 设置 / `THIRD-PARTY.md` / `README.md` / `CHANGELOG.md` / `HISTORY.md` 六处同号，并要求 `CHANGELOG.md` 存在对应版本标题。

## 2. 变更日志

- `CHANGELOG.md` 按版本倒序，一节一版；每节正文原文作为 GitHub Release 正文。
- 只写「这次发布交付了什么」，不写提交对比链接；`HISTORY.md` 承担叙述性历史，不承担发布说明职责。
- 未完成的工作不写入已发布版本的节；新改动先记入 `CHANGELOG.md` 的下一个版本节。

## 3. 发布前检查

打标签前以下各项必须全部成立：

1. `git status` 干净；无密钥、大文件、`dist/`、`node_modules/`、`.work/` 或同步临时文件入库。
2. `npm test`（2559 项断言）、`npm run check`（15 项自检）、`npm run accept`（23 项验收）全部通过。
3. `node tools/check-algo.mjs --all` 输出「实质算法 155 条，待反推空壳 0 条」。
4. `README.md`、`CHANGELOG.md`、`THIRD-PARTY.md`、`SOURCES.json` 的版本、算法数与底本数口径一致。
5. 来源变更时同步更新 `THIRD-PARTY.md` 与证据档（A/B/C/D）。
6. 浏览器实测：新首页与离线 `sw.js` 正常，按需数据集不进预缓存。

## 4. 标签与发布

```sh
git tag -a 1.1.0 -m "release: 1.1.0"
git push origin 1.1.0
```

- 标签为纯数字版本号，必须带注释；推送后在 GitHub Releases 粘贴 `CHANGELOG.md` 对应节正文。
- 站点部署：`npm run build` 产出 `dist/` 静态站点（含生成的 `sw.js`），部署方式见 [docs/DEPLOY.md](./DEPLOY.md)。

## 5. 发布后验证

- 核对 `package.json`、页脚版本号、README 徽章与 CHANGELOG 一致。
- 核对 GitHub About 描述与话题标签与 `docs/naming.md` 一致。
- 在安装过旧版 Service Worker 的浏览器里验证升级路径。

## 6. 回滚与事故处理

- 发布有误时发布修复版本，不改写已发布标签，不强推 `main`。
- 若误提交密钥：立即轮换密钥，用 `git filter-repo` 清理历史，并公告事故；只做删除提交不够。
- 安全事件按 [SECURITY.md](../SECURITY.md) 通过 GitHub Security Advisories 私下处理。

## 相关文件

- 命名与元数据：[docs/naming.md](./naming.md)
- 验收标准：[docs/ACCEPTANCE.md](./ACCEPTANCE.md)
- 部署：[docs/DEPLOY.md](./DEPLOY.md)
- 变更日志：[CHANGELOG.md](../CHANGELOG.md)
