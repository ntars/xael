/**
 * src/core/zuoce/index.js —— 玉匣作厕吉日（《玉匣記》）
 *
 * 规则 ID：137-zuoce-001（作厕吉日）
 * 原句：《玉匣記》「作厕吉日：甲子，丙寅，戊辰，丙申。庚子，壬子，丙辰，为天聋日，百事吉。乙丑，丁卯，己卯，辛巳，乙未，丁酉，己亥，辛丑，辛亥，癸丑，辛酉，为地哑日，百事吉。」
 * 抽取：三组吉日逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const ZUOCE = ['甲子', '丙寅', '戊辰', '丙申', '庚子', '壬子', '丙辰', '乙丑', '丁卯', '己卯', '辛巳', '乙未', '丁酉', '己亥', '辛丑', '辛亥', '癸丑', '辛酉'];
export const TIANLONG = ['庚子', '壬子', '丙辰'];
export const DIYA = ['乙丑', '丁卯', '己卯', '辛巳', '乙未', '丁酉', '己亥', '辛丑', '辛亥', '癸丑', '辛酉'];
export function zuoceOf(gz) {
  const s = String(gz || '').trim();
  return { 日柱: s, 吉日: ZUOCE.includes(s), 天聋: TIANLONG.includes(s), 地哑: DIYA.includes(s) };
}
export const zuoce = { ZUOCE, TIANLONG, DIYA, zuoceOf };
