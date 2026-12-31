/**
 * src/core/yima/index.js —— 三命驿马（《三命通会》）
 *
 * 规则 ID：104-yima-001（驿马）
 * 原句：《三命通会》论驿马：申子辰马在寅，寅午戌马在申，巳酉丑马在亥，亥卯未马在巳。
 * 抽取：三合组 → 驿马支；逐组照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const YIMA = { 申子辰: '寅', 寅午戌: '申', 巳酉丑: '亥', 亥卯未: '巳' };
const GROUP = {};
for (const [g, v] of Object.entries(YIMA)) for (const z of g) GROUP[z] = g;

export function yimaOf(zhi) {
  const z = String(zhi || '').trim().charAt(0);
  const g = GROUP[z];
  return g ? { 支: z, 组: g, 驿马: YIMA[g] } : null;
}
export const yima = { YIMA, yimaOf };
