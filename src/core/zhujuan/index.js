/**
 * src/core/zhujuan/index.js —— 玉匣作猪圈吉日（《玉匣記》）
 *
 * 规则 ID：131-zhujuan-001（作猪圈吉日 / 修猪圈吉日）
 * 原句：《玉匣記》「作猪圈吉日：甲子，戊辰，壬申，甲戌，庚辰，戊子，辛卯，辛巳，甲午，乙未，庚子，壬寅，癸卯，甲辰，乙巳，戊申，壬子。附修猪圈吉日：宜申子辰日。」
 * 抽取：十七日与申子辰日逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const ZHUJUAN = ['甲子', '戊辰', '壬申', '甲戌', '庚辰', '戊子', '辛卯', '辛巳', '甲午', '乙未', '庚子', '壬寅', '癸卯', '甲辰', '乙巳', '戊申', '壬子'];
export function zhujuanOf(gz) {
  const s = String(gz || '').trim();
  return { 日柱: s, 吉日: ZHUJUAN.includes(s), 修圈: /[申子辰]$/.test(s) };
}
export const zhujuan = { ZHUJUAN, zhujuanOf };
