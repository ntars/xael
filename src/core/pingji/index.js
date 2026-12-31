/**
 * src/core/pingji/index.js —— 玉匣平基吉日（《玉匣記》）
 *
 * 规则 ID：119-pingji-001（平基吉日）
 * 原句：《玉匣記》「平基吉日：甲子，乙丑，丁卯，戊辰，庚午，辛未，己卯，辛巳，甲申，乙未，丁酉，己亥，丙午，丁未，壬子，癸丑，甲寅，乙卯，庚申，辛酉。」
 * 抽取：二十日逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const PINGJI = ['甲子', '乙丑', '丁卯', '戊辰', '庚午', '辛未', '己卯', '辛巳', '甲申', '乙未', '丁酉', '己亥', '丙午', '丁未', '壬子', '癸丑', '甲寅', '乙卯', '庚申', '辛酉'];
export function pingjiOf(gz) {
  const s = String(gz || '').trim();
  return { 日柱: s, 吉日: PINGJI.includes(s) };
}
export const pingji = { PINGJI, pingjiOf };
