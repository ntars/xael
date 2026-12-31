/**
 * src/core/zhaifa-wuyao/index.js —— 宅法举隅五要（《宅法举隅》）
 *
 * 规则 ID：55-zhaifa-wuyao-001（相宅五要）
 * 原句：《宅法举隅》自序「其宗要盖有五几，一曰地，二曰门，三曰衢，四曰峤，五曰隅空，凡风气冲气通气，无不详细指陈。」
 * 抽取：相宅五要名目：地、门、衢、峤、隅空；逐项照录，只作条目索引。
 * 证据档：B（原文五要直列）
 */
export const WU_YAO = [
  { 序: 1, 名: '地' }, { 序: 2, 名: '门' }, { 序: 3, 名: '衢' }, { 序: 4, 名: '峤' }, { 序: 5, 名: '隅空' },
];
export function wuyaoOf(q) {
  const s = String(q || '').trim();
  return WU_YAO.find((x) => x.名 === s || s.includes(x.名) || s === String(x.序)) || null;
}
export const zhaifaWuyao = { WU_YAO, wuyaoOf };
