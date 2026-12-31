/**
 * src/core/jiesha/index.js —— 三命劫煞亡神（《三命通会》）
 *
 * 规则 ID：94-jiesha-001（劫煞 / 亡神）
 * 原句：《三命通会》论劫煞亡神：申子辰见巳、寅午戌见亥、巳酉丑见寅、亥卯未见申为劫煞；
 *   申子辰见亥、寅午戌见巳、巳酉丑见申、亥卯未见寅为亡神。
 * 抽取：三合组 → 劫煞、亡神；逐组照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const JIESHA = {
  申子辰: { 劫煞: '巳', 亡神: '亥' },
  寅午戌: { 劫煞: '亥', 亡神: '巳' },
  巳酉丑: { 劫煞: '寅', 亡神: '申' },
  亥卯未: { 劫煞: '申', 亡神: '寅' },
};
const GROUP = {};
for (const [g, v] of Object.entries(JIESHA)) for (const z of g) GROUP[z] = g;

export function jieshaOf(zhi) {
  const z = String(zhi || '').trim().charAt(0);
  const g = GROUP[z];
  return g ? { 支: z, 组: g, ...JIESHA[g] } : null;
}
export const jiesha = { JIESHA, jieshaOf };
