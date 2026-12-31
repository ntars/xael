/**
 * src/core/rudiyan/index.js —— 入地眼阴阳配向（《入地眼全书》）
 *
 * 规则 ID：41-rudiyan-001（水与向八卦夫妇相配）
 * 原句：《入地眼全书》「阴阳相配，福禄永贞。言水与向宜阴阳相配。如坤水来，立乾向；乾水来，立坤向。
 *   巽水来，立卯向；卯水来，立巽向。午水来，立子向；子水来，立午向。酉水来，立艮向；艮水来，立酉向。」
 * 抽取：八路来水配向，逐条照录；只作水向配属索引，不作现实吉凶建议。
 * 证据档：B（原文八路水向直列）
 */
export const SHUI_XIANG = [
  ['坤', '乾'], ['乾', '坤'], ['巽', '卯'], ['卯', '巽'],
  ['午', '子'], ['子', '午'], ['酉', '艮'], ['艮', '酉'],
];
const MAP = Object.fromEntries(SHUI_XIANG);

export function xiangOfShui(shui) {
  const s = String(shui || '').trim().charAt(0);
  return MAP[s] ? { 水: s, 向: MAP[s] } : null;
}
export const rudiyan = { SHUI_XIANG, xiangOfShui };
