/**
 * src/core/sanqi/index.js —— 三命通会三奇（《三命通会》）
 *
 * 规则 ID：58-sanqi-001（天上/地下/人中三奇）
 * 原句：《三命通会》论三奇「顺十干神乙丙丁……甲戊庚……欲识嵓廊官赫奕，名仙多诞癸壬辛。」
 * 抽取：天上三奇甲戊庚、地下三奇乙丙丁、人中三奇壬癸辛；原文重顺布，按四柱天干顺排检三奇。
 * 证据档：B（原文三奇诗句直列；顺排检法依「顺十干神」）
 */
export const SANQI = [
  { 类: '天上三奇', 干: '甲戊庚' },
  { 类: '地下三奇', 干: '乙丙丁' },
  { 类: '人中三奇', 干: '壬癸辛' },
];

export function sanqiOf(stems) {
  const s = Array.isArray(stems) ? stems.join('') : String(stems || '');
  const hit = SANQI.find((x) => s.includes(x.干));
  return hit ? { 类: hit.类, 干: hit.干, 天干: s } : { 类: '未成三奇', 干: null, 天干: s };
}
export const sanqi = { SANQI, sanqiOf };
