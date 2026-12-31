/**
 * src/core/zhaijing/index.js —— 宅经五虚五实（《黄帝宅经》）
 *
 * 规则 ID：30-zhaijing-001（五虚五实）
 * 原句：《黄帝宅经》「宅大人少一虚，宅门大内小二虚，墙院不完三虚，井鳌不处四虚，宅地多、屋少、庭院广五虚；
 *   宅小人多一实，宅大门小二实，墙院完全三实，宅小六畜多四实，宅水沟东南流五实。」
 * 抽取：五虚、五实逐条照录；只作宅法条文索引，不作现实吉凶建议。
 * 证据档：B（原文五虚五实直列）
 */
export const WUXU = [
  { 序: 1, 条: '宅大人少' },
  { 序: 2, 条: '宅门大内小' },
  { 序: 3, 条: '墙院不完' },
  { 序: 4, 条: '井鳌不处' },
  { 序: 5, 条: '宅地多、屋少、庭院广' },
];
export const WUSHI = [
  { 序: 1, 条: '宅小人多' },
  { 序: 2, 条: '宅大门小' },
  { 序: 3, 条: '墙院完全' },
  { 序: 4, 条: '宅小六畜多' },
  { 序: 5, 条: '宅水沟东南流' },
];

export function zhaijingOf(q) {
  const s = String(q || '').trim();
  if (s.includes('虚')) return { 类: '五虚', 条: WUXU };
  if (s.includes('实')) return { 类: '五实', 条: WUSHI };
  return { 类: '五虚五实', 条: { 五虚: WUXU, 五实: WUSHI } };
}
export const zhaijing = { WUXU, WUSHI, zhaijingOf };
