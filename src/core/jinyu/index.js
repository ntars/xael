/**
 * src/core/jinyu/index.js —— 三命通会金舆（《三命通会》）
 *
 * 规则 ID：91-jinyu-001（金舆）
 * 原句：《三命通会》论金舆「金舆者，乃禄前二辰也。如甲子人禄在寅，辰为金舆是也。」
 * 抽取：十干金舆支：甲辰、乙巳、丙戊未、丁己申、庚戌、辛亥、壬丑、癸寅；只作条文索引。
 * 参证：《乾元秘旨》金轝「常居禄前二辰」10/10 与本表相符。
 * 证据档：B（原文直列）
 */
export const JINYU = { 甲: '辰', 乙: '巳', 丙: '未', 戊: '未', 丁: '申', 己: '申', 庚: '戌', 辛: '亥', 壬: '丑', 癸: '寅' };
export function jinyuOf(gan) {
  const g = String(gan || '').trim().charAt(0);
  return JINYU[g] ? { 干: g, 金舆: JINYU[g] } : null;
}
export const jinyu = { JINYU, jinyuOf };
