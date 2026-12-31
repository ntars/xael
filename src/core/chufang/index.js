/**
 * src/core/chufang/index.js —— 玉匣修作厨房吉日（《玉匣記》）
 *
 * 规则 ID：122-chufang-001（修作厨房吉日）
 * 原句：《玉匣記》「修作厨房吉日：丙寅，己巳，辛未，戊寅，己卯，甲申，乙酉，壬子，甲寅，乙卯，己未，庚申。」
 * 抽取：十二日逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const CHUFANG = ['丙寅', '己巳', '辛未', '戊寅', '己卯', '甲申', '乙酉', '壬子', '甲寅', '乙卯', '己未', '庚申'];
export function chufangOf(gz) {
  const s = String(gz || '').trim();
  return { 日柱: s, 吉日: CHUFANG.includes(s) };
}
export const chufang = { CHUFANG, chufangOf };
