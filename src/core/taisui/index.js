/**
 * src/core/taisui/index.js —— 玉匣太岁神煞出游（《玉匣記》）
 *
 * 规则 ID：79-taisui-001（太岁神煞出游日）
 * 原句：《玉匣記》「甲子日东游，己巳日还位；丙子日南游，辛巳日还位；戊子日游中宫，癸巳日还位；庚子日西游，乙巳日还位；壬子日北游，丁巳日还位。」
 * 抽取：五方出游日与还位日，逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const CHUYOU = { 东: '甲子', 南: '丙子', 中: '戊子', 西: '庚子', 北: '壬子' };
export const HUANWEI = { 东: '己巳', 南: '辛巳', 中: '癸巳', 西: '乙巳', 北: '丁巳' };

export function taisuiOf(fang) {
  const f = String(fang || '').trim().charAt(0);
  return CHUYOU[f] ? { 方: f, 出游: CHUYOU[f], 还位: HUANWEI[f] } : null;
}
export const taisui = { CHUYOU, HUANWEI, taisuiOf };
