/**
 * src/core/xiayang/index.js —— 玉匣下秧吉日（《玉匣記》）
 *
 * 规则 ID：140-xiayang-001（下秧吉日）
 * 原句：《玉匣記》「下秧吉日：辛未，癸酉，壬午，庚寅，壬午，甲辰，乙巳，丙午，丁未，戊申，己酉，乙卯，辛酉。」
 * 抽取：逐项照录（壬午重出一次）；只作条文索引。
 * 证据档：B（原文直列）
 */
export const XIAYANG = ['辛未', '癸酉', '壬午', '庚寅', '甲辰', '乙巳', '丙午', '丁未', '戊申', '己酉', '乙卯', '辛酉'];
export function xiayangOf(gz) {
  const s = String(gz || '').trim();
  return { 日柱: s, 吉日: XIAYANG.includes(s) };
}
export const xiayang = { XIAYANG, xiayangOf };
