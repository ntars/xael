/**
 * src/core/yuguan-shen/index.js —— 玉管照神相神（《玉管照神局》）
 *
 * 规则 ID：72-yuguanshen-001（相神深浅与用合）
 * 原句：《玉管照神局》「神之在人，欲其深不欲其浅；神深则智深，神浅则智浅；用则开于眼，合则收于心；
 *   近观则有媚，远观则有威；其瞻视有力，其睡卧易醒。」
 * 抽取：相神四目（深浅、用合、近远、瞻视睡卧），逐项照录；只作条文索引。
 * 证据档：B（原文相神直列）
 */
export const SHEN_RULES = [
  { 名: '深浅', 诀: '神深则智深，神浅则智浅；欲其深不欲其浅' },
  { 名: '用合', 诀: '用则开于眼，合则收于心' },
  { 名: '近远', 诀: '近观则有媚，远观则有威' },
  { 名: '瞻视睡卧', 诀: '其瞻视有力，其睡卧易醒' },
];

export function yuguanShenOf(q) {
  const s = String(q || '').trim();
  return SHEN_RULES.find((x) => x.名 === s || s.includes(x.名)) || null;
}
export const yuguanShen = { SHEN_RULES, yuguanShenOf };
