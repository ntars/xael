# 部署说明

本项目是**纯静态的浏览器 PWA**：原生 ES2020+，Vite 构建，运行时零依赖。
内核在 `src/core/`（与平台无关），外壳在 `src/app.js` 与 `src/ui/`，只负责交互与渲染。

## 一、构建

```bash
npm install       # 仅装开发依赖（Vite、puppeteer-core），运行时零依赖
npm run build     # = prebuild: build-data → build-docs → gen-sources → vite build → gen-sw
```

`prebuild` 先执行三步生成器，再进 Vite 打包：

- `scripts/build-data.mjs`：读 `refs-texts/` 与 `src/core/`，生成 `public/data/`（graph / books / reverse / evidence）并把三份按需数据集（`kangxi.json`、`guanyin100.json`、`dreams.json`）复制进去；
- `scripts/build-docs.mjs`：把 `docs/site/*.md` 转成 `public/docs/{manual,faq,troubleshoot,perf}.html`；
- `scripts/gen-sources.mjs`：从 `SOURCES.json` 与底本头部著录生成 `public/sources.html`。

产物写入 `dist/`（已被 `.gitignore` 排除，不入库，由构建生成）：

```text
dist/index.html              站点入口（SPA 壳，hash 路由）
dist/assets/                 入口脚本、样式与按需分片（render / boards / pan 等）
dist/data/                   books.json、graph.json、reverse.json、evidence.json、companions.json
                             + kangxi.json / guanyin100.json / dreams.json（按需 fetch）
dist/docs/*.html             四篇用户文档（独立静态页）
dist/sources.html            来源与版权页（构建生成）
dist/sw.js                   构建期生成：内容哈希作缓存版本，逐文件预缓存（三份大数据集除外）
dist/manifest.json、offline.html、404.html、THIRD-PARTY.txt、图标
```

## 二、EdgeOne Pages 部署

1. EdgeOne Pages 新建项目，绑定 GitHub 仓库 `ntars/xael`，**生产分支 `main`**；
2. 项目根目录的 `edgeone.json` 已声明构建配置（优先级高于控制台，也可在控制台核对）：
   - 安装命令：`npm install`
   - 构建命令：`npm run build`
   - 输出目录：`./dist`
   - 框架预设选 **Other**（纯静态）；
3. 绑定自定义域名并开启 HTTPS；SPA 走 hash 路由，不需要服务端重写规则。

向 `main` 推送即触发 EdgeOne 构建。**部署链路不依赖任何 GitHub Actions**：仓库内无 `.github/workflows/`。

## 三、推送前自检（可本地复跑，全绿再推）

```bash
npm run data      # 重建 public/data、public/docs、public/sources.html
npm test          # 全量断言，Node 直跑，无测试框架
npm run build     # 产物 + sw.js
npm run check     # preflight 15 项
npm run accept    # 端到端验收：首屏预算 / 视图 / 盘面 / 离线 / 视口 / 旧门牌
```

## 四、本地预览

```bash
python3 -m http.server -d dist 8080
```

Service Worker 需 `https` 或 `localhost`；用 `file://` 直接打开会跳过离线缓存，且浏览器会禁止读取 `/data/*.json`。
