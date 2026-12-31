/**
 * src/core/zhaifa/index.js —— 宅法举隅相局（《宅法举隅》）
 *
 * 规则 ID：33-zhaifa-001（凭水立局）
 * 原句：《宅法举隅》相局「阳宅凭水立局，水在南为坎局，水在北为离局，水在东为兑局，水在西为震局，
 *   水在东南隅为乾局，水在西南隅为艮局，水在西北隅为巽局，水在东北隅为坤局，四面有水，远近相等，为中宫局。」
 * 抽取：水之方位 → 八局与中宫局，逐项照录；只作宅法条文索引，不作现实吉凶建议。
 * 证据档：B（原文逐方列局直证）
 */
export const JU_BY_WATER = {
  南: '坎局', 北: '离局', 东: '兑局', 西: '震局',
  东南: '乾局', 西南: '艮局', 西北: '巽局', 东北: '坤局',
  四面: '中宫局',
};

export function juOf(dir) {
  const d = String(dir || '').trim();
  if (!d) return null;
  if (JU_BY_WATER[d]) return { 方: d, 局: JU_BY_WATER[d] };
  const keys = Object.keys(JU_BY_WATER).sort((a, b) => b.length - a.length);
  const k = keys.find((x) => d.includes(x));
  return k ? { 方: k, 局: JU_BY_WATER[k] } : null;
}
export const zhaifa = { JU_BY_WATER, juOf };
