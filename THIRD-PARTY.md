Xael（玄玖灵犀）— 传统术数文献整理与数字化演算内核
Copyright (c) 2024–2026 星玖工作室 Ntarstudio

本产品是自由软件；在遵守许可的前提下，你可以再分发与/或修改它。
本文件回答三个问题：本项目自身归谁、用了别人的什么、再分发时必须保留什么。

================================================================================
一、许可与商标
================================================================================

本项目采用 MIT 许可，全文见根目录 LICENSE。全部源码、文档、测试与构建脚本统一适用，
不按目录区分，不存在第二套许可。

  版权所有：Copyright (c) 2024–2026 星玖工作室 Ntarstudio
  项目地址：https://github.com/ntars/xael
  产品英文名：Xael（当前版本 1.1.0，真值见 package.json；preflight 第 ① 项校验 package.json / settings.js / THIRD-PARTY / README / CHANGELOG / HISTORY 六处同号，并要求 CHANGELOG 有 `## [1.1.0]` 版本标题）

  · refs-texts/（古籍原文）→ 原文公有领域，校勘成果保留所有权利
  · material/ → 不入库，已列入 .gitignore（原因为来源与许可不明）
  · 图标为 Apple SF Symbols 的轮廓，版权归 Apple Inc.，不随本项目许可再授权
  · 品牌名称、Logo、界面设计 → 保留所有权利

许可义务（摘要，法律效力以 LICENSE 英文原文为准）：
  · 保留版权声明、许可文本与各源文件中的声明；
  · 修改版不得使用原品牌暗示官方背书。

MIT 只给代码权利，不给商标权。

================================================================================
二、第三方组件
================================================================================

运行时第三方依赖：无（零依赖）。

  全部 26,299 行内核源码（143 个 .js 文件，另有 3 个按需 JSON 数据集，见下）+ 共享层与 Web 外壳均为纯 JavaScript，
  仅依赖 ECMAScript 2015+ 语言标准与各端自身运行时，
  不引入任何 npm 包、任何字体、任何图标库、任何网络 API。

  历史版本曾内嵌 lunar-javascript 与 iztro 的发行包文件；1.0.0 重构后这些
  内嵌第三方代码已全部移除，对应算法（农历、干支、节气、紫微安星）由本项目
  依据天文算法与传统规则独立重写。

开发期外部环境（不随本项目分发，无分发义务）：
  · Node.js（测试与脚本运行环境）
    - 版权方：OpenJS Foundation
    - 许可证：MIT（原文见 https://nodejs.org/en/about/previous-releases 与 Node.js 仓库 LICENSE）
    - 项目地址：https://nodejs.org/
    - 用途：运行测试与脚本；是否修改：否；是否分发：否。

算法理论出处（不受版权约束，本项目实现为独立编写）：
  · Jean Meeus, "Astronomical Algorithms"（第二版，Willmann-Bell, 1998）
    - 版权方：Jean Meeus / Willmann-Bell, Inc.
    - 项目地址：https://www.willbell.com/math/mc1.htm
    - 用途：历法层（src/core/calendar/solar.js / astronomy.js / lunar2.js /
      jieqi2.js）的太阳几何黄经级数（原书第 25 章）、朔日月日级数（第 49 章）
      与 ΔT 的 Espenak-Meeus 多项式。
    - 是否修改：算法思想参照原书，全部代码为本项目全新实现，未复制任何源码。

算法思想参考（思路与规则参照；随附数据表逐项声明）：

  · lunar-javascript 1.6.x（版权方：6tail，许可证 MIT）
    - 项目地址：https://github.com/6tail/lunar-javascript
    - 参考内容：农历/干支/节气接口的组织方式、四柱换日（子初/子正）与立春换年
      的口径设计。1.0.0 的历法层（src/core/calendar/）为本项目独立实现，
      使用儒略日 + Meeus 级数 + 朔日定月 + 无中气置闰，不含其代码。
    - 数据表声明（MIT 许可收录）：
      src/core/calendar/data/shuoqi-tables.js —— 寿星精密朔气表
      （SHUO_KB/QI_KB/SB/QB，条目源自寿星万年历公开数据，用于 1985 年前
      朔与节气的整日判定）；src/core/calendar/data/yiji-tables.js ——
      通书宜忌/神煞表（YI_JI/DAY_YI_JI/SHEN_SHA/DAY_SHEN_SHA，条目源自
      《玉匣记》系公版古籍通书）。两表随该库发行包分发，本项目原样收录
      数据内容；查表代码（shuoqi.js / huangli/yiji.js）为本项目全新实现。
    - 是否修改：代码未复制，仅作口径参照；数据表按 MIT 许可收录并声明。

  · iztro 2.6.2（版权方：Sylar Long，许可证 MIT）
    - 项目地址：https://github.com/SylarLong/iztro
    - 参考内容：紫微斗数安星步骤的顺序与五行局/命宫取法、闰月归属的通行处理。
      1.0.0 的紫微模块（src/core/ziwei/）为本项目独立实现。
    - 是否修改：未复制代码，仅作口径参照与结果对拍（对拍脚本不随源码分发）。

  · 所给《万年历算法》逆向包（用户提供的 APK 逆向 JS 片段，原包无明确许可证）
    - 历史口径（1.0.0–2026-12-17）：仅参考功能划分与大致口径，未采用其源码与内嵌数据。
    - 现状（2026-12-18 起，按用户要求接入「算法补全」）：
      · 采用数据：`src/core/guanyin/data/lots100.json`（观音灵签 100 支，民间流通签本，
        简等制上/中/下签）、`src/core/dreams/data/dreams.json`（《周公解梦》民间汇编
        4686 条词条）；两份数据按原包数据模块（`观音灵签.js`、`解梦.js`）转成 JSON，
        由 `scripts/build-data.mjs` 复制到 `public/data/` 供浏览器按需 fetch。
      · 参考口径：其《干支.js》《节气.js》《农历.js》的日干支锚点与农历映射用于
        交叉核对本项目自研历法层，未复制其源码；《黄历宜忌.js》40 年逐日表、
        《地理.js》地名表、《九星.js》残片未采用。
      · 证据档：两份采用数据均为库外民间汇编，已在 `docs/EVIDENCE-MAP.md` 标 C；
        若原权利人主张权利，应删除两份 JSON 数据并重建 `public/data`。

  · 康熙字典笔画 / 五格剖象离线算法包（用户所给 `kxzd-algo`，MIT）
    - 采用内容：`src/core/kangxi/data/kangxi.json`（102999 字，字 → 部首号/部外笔画/
      康熙笔画/繁体字/拼音）、`radicals214.js`（214 康熙部首及笔画）、`shuli81.js`
      （81 数理吉凶表）、`compoundSurnames.js`（常见复姓表）；`src/core/kangxi/`
      下笔画、五格、三才、数理、整名算法按同口径整理入本项目模块格式。
    - 数据来源：原包 README 声明按 Unicode 官方 Unihan 的 kRSUnicode（214 部首索引）
      与 kangxizidian.com.cn 公开样本校准，并与 MIT 源表交叉复核（19 / 19 站点样本命中）。
      Unihan 数据适用 Unicode License v3；源表适用 MIT。本项目再分发时保留本声明。
    - 证据档：库内 511 部底本未收《康熙字典》全文，五格 / 三才 / 81 数理为近世通行
      姓名学，统标 C（库外）。

  · 各术数流派口径（奇门拆补法、六壬九宗门、京房纳甲、八宅大游年等）
    依据公开出版的传统文献整理，属公有领域知识，本项目独立实现。

数据来源说明：
  · 法定节假日与调休数据（src/core/calendar/festival.js）由本项目依据
    2007–2026 年国务院历年公告（中国政府网 https://www.gov.cn/ 发布的公开文件）
    自行录入，非第三方数据集拷贝。
  · 术数流派口径（docs/CALIBER-NOTES.md）依据公开出版的传统文献与主流
    流派共识整理，口径选择已在文档中逐条注明。
  · refs-texts/ 目录收录 511 部公版古籍与术数文献（明清及以前传本为主；民国著作
    须作者已过著作权保护期），电子底本主要来自殆知阁电子文本（GitHub
    daizhigev20，易藏/术数）及维基文库等公开来源，收录时仅统一换行、删行尾空格、
    压缩连续空行或按 front-matter 著录重排；校对状态为「未精校」，对外引用前
    请核对影印本。该目录仅供仓库内查证，正文不进网页发布包。

================================================================================
三、本项目自有文件
================================================================================

  · src/core/ 下全部内核模块（calendar / almanac / four-pillars / purple-star / mystic-gates /
    six-ren / six-lines / plum-blossom / geomancy / common / features，共 143 个 .js 文件 26,299 行；另有 kangxi / guanyin / dreams 三份按需 JSON 数据集）
  · src/shared/ 共享层（1 个文件 55 行：版本与主题偏好设置）
  · src/ui/ 界面模块与 src/app.js、src/app.css（浏览器 PWA 外壳）
  · scripts/ 数据管线（build-data / build-docs / gen-sources / gen-sw / pan-gen）
  · tests/ 全部测试（Node 直跑，零依赖）
  · tools/ 自检与底本重排工具（preflight / accept / check-* / audit-invariants / retype*）
  · docs/ 全部文档；README.md / 本文件

================================================================================
四、再分发要求
================================================================================

使用或再分发本项目时，请一并保留：
  1. 本文件；
  2. 根目录的 LICENSE（MIT）许可全文；
  3. 源文件中已有的版权与许可声明。

================================================================================

本文件最后核对：2026-12-31（1.1.0 源码清理）
核对范围：src/ 全部源文件的外部依赖扫描（确认零第三方内嵌）、tests/ 运行环境、节假日数据来源、算法思想参考项目与数据来源声明。
