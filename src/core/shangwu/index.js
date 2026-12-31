/**
 * src/core/shangwu/index.js —— 玉匣上兀下兀（《玉匣記》）
 *
 * 规则 ID：97-shangwu-001（上兀下兀日）
 * 原句：《玉匣記》「阳乾阴巽起正轮，月上初一并顺寻，巽上坤下为兀日，上官入学并遭迍。甲丙戊庚壬为阳，正月起乾；乙丁己辛癸为阴，正月起巽。……巽为四缘，上兀日，坤为二黑，下兀日，不可用。」
 * 抽取：阳年/阴年正月起宫与上兀巽、下兀坤名目；原文图表残缺，不强推日序；只作条文索引。
 * 证据档：B（原文直列）
 */
export const SHANGWU = { 上兀: '巽', 下兀: '坤' };
export const YANG_STEM = ['甲', '丙', '戊', '庚', '壬'];
export const YIN_STEM = ['乙', '丁', '己', '辛', '癸'];

export function shangwuOf(gan) {
  const g = String(gan || '').trim().charAt(0);
  if (YANG_STEM.includes(g)) return { 干: g, 类: '阳年', 正月起: '乾' };
  if (YIN_STEM.includes(g)) return { 干: g, 类: '阴年', 正月起: '巽' };
  return null;
}
export const shangwu = { SHANGWU, YANG_STEM, YIN_STEM, shangwuOf };
