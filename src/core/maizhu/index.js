/**
 * src/core/maizhu/index.js —— 玉匣买猪吉日（《玉匣記》）
 *
 * 规则 ID：130-maizhu-001（买猪吉日 / 出猪凶日）
 * 原句：《玉匣記》「买猪吉日：甲子，乙丑，癸未，乙未，甲辰，壬子，癸丑，丙辰，壬戌。忌破群日。附出猪凶日：亥不出猪。」
 * 抽取：九日与亥日逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const MAIZHU = ['甲子', '乙丑', '癸未', '乙未', '甲辰', '壬子', '癸丑', '丙辰', '壬戌'];
export function maizhuOf(gz) {
  const s = String(gz || '').trim();
  return { 日柱: s, 吉日: MAIZHU.includes(s), 出猪凶: /亥$/.test(s) };
}
export const maizhu = { MAIZHU, maizhuOf };
