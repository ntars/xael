/**
 * src/core/chuanjing/index.js —— 玉匣穿井修井吉日（《玉匣記》）
 *
 * 规则 ID：134-chuanjing-001（穿井吉日 / 修井吉日）
 * 原句：《玉匣記》「穿井吉日：甲子，乙丑，甲午，庚子，辛丑，壬寅，乙巳，辛亥，辛酉，癸酉。修井吉日：庚子，辛丑，甲申，癸丑，乙巳，丁巳，辛亥。」
 * 抽取：穿井十日与修井七日逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const CHUANJING = ['甲子', '乙丑', '甲午', '庚子', '辛丑', '壬寅', '乙巳', '辛亥', '辛酉', '癸酉'];
export const XIUJING = ['庚子', '辛丑', '甲申', '癸丑', '乙巳', '丁巳', '辛亥'];
export function chuanjingOf(gz) {
  const s = String(gz || '').trim();
  return { 日柱: s, 穿井: CHUANJING.includes(s), 修井: XIUJING.includes(s) };
}
export const chuanjing = { CHUANJING, XIUJING, chuanjingOf };
