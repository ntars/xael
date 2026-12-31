/**
 * src/core/gongdu/index.js —— 公笃相法痣相（《公笃相法》）
 *
 * 规则 ID：50-gongdu-001（面痣身痣宜忌）
 * 原句：《公笃相法》「面无善痣……凡病宜隐藏则吉，露出则凶……全身之痣，惟结喉一痣最凶……腰肾痣亦不好……
 *   痣佳者，惟足心生正方贵，次则阴上，又次则脐之上下，又次则膝乳螺骨。」「黑红而高者为痣，红而平者为记，黑而平者为斑。」
 * 抽取：吉痣部位、凶痣部位与痣/记/斑形态，逐项照录；只作文本索引，不作医疗或现实吉凶建议。
 * 证据档：B（原文痣相宜忌直列）
 */
export const MOLES_GOOD = ['足心', '阴上', '脐之上下', '膝', '乳', '螺骨'];
export const MOLES_BAD = ['结喉', '腰肾', '面痣露出'];
export const MOLE_TYPES = { 痣: '黑红而高者', 记: '红而平者', 斑: '黑而平者' };

export function gongduOf(part) {
  const s = String(part || '').trim();
  if (MOLES_BAD.some((x) => s.includes(x))) return { 类: '凶痣', 部位: s };
  if (MOLES_GOOD.some((x) => s.includes(x))) return { 类: '吉痣', 部位: s };
  if (MOLE_TYPES[s]) return { 类: '形态', 形: s, 释: MOLE_TYPES[s] };
  return null;
}
export const gongdu = { MOLES_GOOD, MOLES_BAD, MOLE_TYPES, gongduOf };
