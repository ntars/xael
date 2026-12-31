/**
 * src/core/qigong/index.js —— 玉匣起工架马吉日（《玉匣記》）
 *
 * 规则 ID：121-qigong-001（起工架马吉日）
 * 原句：《玉匣記》「起工架马吉日：己巳，辛未，甲戌，乙亥，戊寅，己卯，壬午，甲申，乙酉，戊子，庚寅，乙未，己亥，壬寅，癸卯，丙午，戊申，己酉，壬子，乙卯，己未，庚申，辛酉。」
 * 抽取：二十三日逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const QIGONG = ['己巳', '辛未', '甲戌', '乙亥', '戊寅', '己卯', '壬午', '甲申', '乙酉', '戊子', '庚寅', '乙未', '己亥', '壬寅', '癸卯', '丙午', '戊申', '己酉', '壬子', '乙卯', '己未', '庚申', '辛酉'];
export function qigongOf(gz) {
  const s = String(gz || '').trim();
  return { 日柱: s, 吉日: QIGONG.includes(s) };
}
export const qigong = { QIGONG, qigongOf };
