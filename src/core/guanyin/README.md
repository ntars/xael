# guanyin —— 观音灵签百签

库外民间流通《观音灵签》一百支的离线索引与检索模块。只做「按签号取签 / 按字面检索」，不编造抽签概率，也不把简等制换算成九等制。

## 规则

| 编号 | 规则 | 说明 | 证据档 |
|---|---|---|---|
| GY-01 | 百签索引 | 签号 1–100；字段：签名、等级（上/中/下签）、签诗四句、解曰、分门断语、典故、详解 | C（库外异本） |
| GY-02 | 签文检索 | 在签名、签诗、解曰、典故、详解中做字面匹配，命中上限 8 支 | C（库外异本） |

## 数据

`data/lots100.json`（100 支，153 KB）。`npm run data` 会复制为 `public/data/guanyin100.json`，浏览器按需加载。

等级分布（据来源本）：上签 23、中签 59、下签 18。

## 口径说明

- 本签本与库内《护国嘉济江东王灵签》不是同一签系（同名签有 94 / 100 同名，签诗仅 1 / 100 四句全同；等级一为九等制、一为简等制）。两者并存，不合并、不互改。
- 来源为所给逆向包中的 `assets/lots/*.json` / `观音灵签.js`；历史来源与授权见仓库 `THIRD-PARTY.md`。
- 检索是字面匹配，不做同义替换或预测。

## 用法

```js
import { readFileSync } from 'node:fs';
import { getLot, searchLots, lotHeadline } from './src/core/guanyin/index.js';

const lots = JSON.parse(readFileSync('./src/core/guanyin/data/lots100.json', 'utf8'));
const lot = getLot(1, lots);
console.log(lotHeadline(lot), lot.poem);
searchLots('姻缘', lots, 3);
```
