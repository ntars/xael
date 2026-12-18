/**
 * src/core/kangxi/index.js —— 康熙字典查字 · 五格剖象 · 三才 · 81 数理
 *
 * 规则 ID：KX-01 康熙笔画；KX-02 五格；KX-03 三才；KX-04 81 数理；KX-05 数理五行
 * 原句（库外 康熙字典 部首检字体例）：「每字先标部首，次列部外笔画；部首笔画与部外笔画合为总画」。
 *   库内底本未收 康熙字典 全文（511 部底本中无此书），本条按 Unihan kRSUnicode 的 214 部首
 *   数据复原计数口径；数据来源与校准见 README.md 与仓库 THIRD-PARTY.md。
 * 抽取：
 *   · 康熙笔画 = 部首的康熙笔画 + 部外笔画。
 *   · 五格：天格=姓和(+单姓 1)；人格=姓末+名首；地格=名和(+单名 1)；
 *     总格=全部笔画和；外格=总格−人格(+单名 1)(+单姓 1)。
 *   · 三才：取天/人/地三格数理尾数的五行，按生克关系计分
 *     （相生 +2、比和/受生 +1、相克 −2、受克 −1），两段相加定五档。
 *     本仓按规则推导，不冒充某流派 125 组原表。
 *   · 81 数理：吉 / 半吉 / 凶 三档；过 81 者减 80 再判。
 *   · 数理五行取尾数：1/2 木、3/4 火、5/6 土、7/8 金、9/0 水。
 * 证据档：C（五格、三才、81 数理皆近世通行姓名学；康熙字典全文与通行数理表均未入库，
 *   笔画数据按公开 Unihan 数据集复原并抽样校准，不称原书直证）
 *
 * 数据集：data/kangxi.json（102999 字，字 → [部首号, 部外笔画, 康熙笔画, 繁体字, 拼音]）。
 */

export { strokeOf, strokesOf } from './strokes.js';
export { computeWuge } from './wuge.js';
export { sancai, gradeByScore } from './sancai.js';
export { shuli } from './shuli.js';
export { numericElement, relation, RELATION_SCORE, GENERATES, OVERCOMES, ELEMENTS } from './wuxing.js';
export { analyzeName, explain } from './name.js';
export { RADICAL_CHARS, RADICAL_STROKES } from './data/radicals214.js';
export { AUSPICIOUS, HALF_AUSPICIOUS } from './data/shuli81.js';
export { COMPOUND_SURNAMES } from './data/compoundSurnames.js';

import { strokeOf, strokesOf } from './strokes.js';
import { computeWuge } from './wuge.js';
import { sancai } from './sancai.js';
import { shuli } from './shuli.js';
import { numericElement, relation } from './wuxing.js';
import { analyzeName, explain } from './name.js';

/**
 * 用给定数据集造一个开箱即用的工具集。
 * @param {object} dataset 由 data/kangxi.json 载入的字典
 */
export function createNamingLib(dataset) {
  return {
    strokeOf: (char) => strokeOf(char, dataset),
    strokesOf: (text) => strokesOf(text, dataset),
    analyzeName: (name, options) => analyzeName(name, dataset, options),
    explain,
    computeWuge,
    sancai,
    shuli,
    numericElement,
    relation,
  };
}
