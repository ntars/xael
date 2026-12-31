/**
 * src/core/zaozao/index.js —— 玉匣作灶吉日（《玉匣記》）
 *
 * 规则 ID：118-zaozao-001（作灶吉日）
 * 原句：《玉匣記》「作灶吉日：宜向西南，吉；东北，凶。甲子，乙丑，己巳，庚午，辛未，癸酉，甲戌，乙亥，癸未，甲申，壬辰，乙未，辛亥，癸丑，甲寅，乙卯，乙未，庚申。正、二月：戌、丑日；三、四月：子、卯日；五、六月：寅、巳日；七、八月：辰、未日；九、十月：午、酉日；十一、十二月：申、亥日。」
 * 抽取：作灶日柱与逐月日支、方位吉凶，逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const ZAOZAO = ['甲子', '乙丑', '己巳', '庚午', '辛未', '癸酉', '甲戌', '乙亥', '癸未', '甲申', '壬辰', '乙未', '辛亥', '癸丑', '甲寅', '乙卯', '乙未', '庚申'];
export const MONTH_ZHI = {
  1: ['戌', '丑'], 2: ['戌', '丑'], 3: ['子', '卯'], 4: ['子', '卯'], 5: ['寅', '巳'], 6: ['寅', '巳'],
  7: ['辰', '未'], 8: ['辰', '未'], 9: ['午', '酉'], 10: ['午', '酉'], 11: ['申', '亥'], 12: ['申', '亥'],
};
export function zaozaoOf(month, dayZhi) {
  const m = Number(month);
  if (!MONTH_ZHI[m]) return null;
  const z = String(dayZhi || '').trim().charAt(0);
  return { 月: m, 宜支: MONTH_ZHI[m], 日支: z, 合: MONTH_ZHI[m].includes(z) };
}
export const zaozao = { ZAOZAO, MONTH_ZHI, zaozaoOf };
