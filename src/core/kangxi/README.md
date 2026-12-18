# kangxi —— 康熙字典查字 · 五格剖象 · 三才 · 81 数理

数据与算法分离的离线查字 / 姓名分析模块。**不受生辰约束**：既可查单字笔画、部首、繁体、拼音，也可对整名做五格剖象。

## 规则

| 编号 | 规则 | 说明 | 证据档 |
|---|---|---|---|
| KX-01 | 康熙笔画 | 康熙笔画 = 214 部首的康熙笔画 + 部外笔画（数据按 Unihan kRSUnicode 复原） | C（库外字典体例，底本未入库） |
| KX-02 | 五格 | 天=姓和(+单姓 1)；人=姓末+名首；地=名和(+单名 1)；总=全和；外=总−人(+单名 1)(+单姓 1) | C（近世通行姓名学） |
| KX-03 | 三才 | 天/人/地三格数理尾数取五行，按两段生克计分：相生 +2、比和/受生 +1、相克 −2、受克 −1 | C（规则推导，不冒充 125 组原表） |
| KX-04 | 81 数理 | 过 81 减 80；分吉 / 半吉 / 凶三档 | C（近世通行数理表） |
| KX-05 | 数理五行 | 数理尾数 1/2 木、3/4 火、5/6 土、7/8 金、9/0 水 | C（通行口诀，无争议） |

> 库内 511 部底本未收《康熙字典》全文；姓名学的五格、三才、81 数理亦属近世通行术，不在库内 511 部之中。故全部标 C，不称原书直证。笔画数据集来自 Unicode Unihan 的 214 部首编码，与 MIT 源表交叉复核（原包报告 `cross-check-v1.md`，19 / 19 站点样本命中）；授权与来源见仓库 `THIRD-PARTY.md`。

## 数据

`data/kangxi.json`：102999 字，`字 → [部首号, 部外笔画, 康熙笔画, 繁体字, 拼音]`。2.6 MB，浏览器按需 `fetch ./data/kangxi.json`（`npm run data` 会从本目录复制到 `public/data/`）。

- `data/radicals214.js`：214 康熙部首及部首笔画。
- `data/shuli81.js`：81 数理吉凶表（`AUSPICIOUS`、`HALF_AUSPICIOUS`，其余为凶）。
- `data/compoundSurnames.js`：常见复姓表（用于判断单姓 / 复姓）。

## 用法

```js
import { readFileSync } from 'node:fs';
import { strokeOf, analyzeName, explain } from './src/core/kangxi/index.js';

const ds = JSON.parse(readFileSync('./src/core/kangxi/data/kangxi.json', 'utf8'));
strokeOf('明', ds);
// { char:'明', found:true, strokes:8, radical:72, radicalChar:'日', extra:4, traditional:null, pinyin:'míng' }
explain(analyzeName('王明', ds));
```

算法与数据完全分离：换一份字典或数理表，`createNamingLib(dataset)` 照常工作。

## 边界

- 查不到的字，`strokeOf` 返回 `found: false`，`strokesOf` 直接抛错，不静默算错。
- 「王」等部首字在 Unihan 里部外笔画可为 `-1`（部首本身少一笔的变体），合数仍为康熙笔画 4，不改写原始数据。
- 三才等级是规则推导档，不是某个流派 125 组原表；`gradeByScore` 可整体替换。
- 输出结论只做描述（吉 / 平稳 / 需调整），不给百分制评分。
