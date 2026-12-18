# Xael 命名规范

> 本文件解决什么问题：记录项目名称、取名理由、命名时的查重与占用核查，以及全仓库统一使用的命名与元数据约定。

## 1. 项目名称

| 字段 | 值 |
| --- | --- |
| 英文名 | `xael` |
| 中文名 | 玄玖灵犀 |
| 仓库 | `https://github.com/ntars/xael` |
| 官网 | `https://x.ntars.cn/` |
| 类型 | 自造品牌名（英文 `Xael` 为「玄」的音译变体；中文「玄玖灵犀」取「玄之又玄」「心有灵犀」） |
| 字符 | 仅小写 ASCII 字母，4 个字符 |
| 理由 | 中文名承载「演乾坤 · 知天命」的品牌气质；英文名短、可用于仓库名、npm 包名与域名子域 |
| 包名 | `xael`（`package.json` 的 `name`） |

名称于 2026 年项目建立时确定；仓库路径 `ntars/xael` 为唯一官方仓库，同名 npm 包名与 `x.ntars.cn` 子域由本项目使用。

## 2. 占用核查

| 命名空间 | 结果 |
| --- | --- |
| GitHub 仓库 `ntars/xael` | 官方仓库（2026 年建立） |
| npm `xael` | 仅作本地/私有包名使用，不发布到公共 npm |
| 域名 | 使用子域 `x.ntars.cn`，不单独注册 `.com` |

## 3. 仓库元数据规则

- **仓库描述（双语合并格式）**：主语言（简体中文）在前，英文在后，用 ` | ` 分隔。
  `玄玖灵犀 Xael：中国传统历法与术数文献库——36 项可运行算法、511 部底本著录，本机从零推算、不查表、不联网、零运行时依赖。 | Xael: Chinese calendrics and mantic literature as visual library — 36 runnable algorithms, 511 sources, local-first.`
- **话题标签**（英文小写、连字符分词，上限 20 个）：`almanac`, `bazi`, `calendar`, `chinese-classics`, `chinese-culture`, `da-liuren`, `digital-humanities`, `ephemeris`, `javascript`, `liuyao`, `local-first`, `lunar-calendar`, `meihua-yishu`, `offline-first`, `pwa`, `qimen-dunjia`, `sexagenary-cycle`, `solar-terms`, `textual-research`, `ziwei-doushu`。
- README 首屏「仓库描述 / Repository Description」、GitHub About、本文件三处必须一致。

## 4. 文件与目录约定

| 项目 | 约定 |
| --- | --- |
| 主 README | `README.md`（简体中文，唯一主版本） |
| 社区文件 | `LICENSE`、`THIRD-PARTY.md`、`CONTRIBUTING.md`、`SECURITY.md`、`CODE_OF_CONDUCT.md`、`CHANGELOG.md` |
| 过程文档 | `docs/naming.md`、`docs/release.md`、`docs/DESIGN.md`、`docs/ACCEPTANCE.md`、`docs/PERF.md` 等 |
| Issue/PR 模板 | `.github/ISSUE_TEMPLATE/*.yml`、`.github/PULL_REQUEST_TEMPLATE.md` |
| 核心代码 | `src/core/`（按门类分目录）、`src/shared/`、`src/ui/` |
| 底本 | `refs-texts/`（公版原文，只读，单一真源） |
| 版本号 | 三段纯数字（如 `1.1.0`），不带 `v` 前缀；真源为 `package.json` |

## 相关文件

- 发布与版本规则：[docs/release.md](./release.md)
- 第三方与来源披露：[THIRD-PARTY.md](../THIRD-PARTY.md)
- 设计与取舍：[docs/DESIGN.md](./DESIGN.md)
