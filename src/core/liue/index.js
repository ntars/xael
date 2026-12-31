/**
 * src/core/liue/index.js —— 三命六厄（《三命通会》）
 *
 * 规则 ID：99-liue-001（六厄）
 * 原句：《三命通会》「论六厄……申子辰水局水死在卯，寅午戌火局火死在酉，亥卯未木局木死在午，巳酉丑金局金死在子，所以为厄。」
 * 抽取：三合局 → 六厄支；逐组照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const LIUE = { 申子辰: '卯', 寅午戌: '酉', 亥卯未: '午', 巳酉丑: '子' };
const GROUP = {};
for (const [g, v] of Object.entries(LIUE)) for (const z of g) GROUP[z] = g;

export function liueOf(zhi) {
  const z = String(zhi || '').trim().charAt(0);
  const g = GROUP[z];
  return g ? { 支: z, 组: g, 六厄: LIUE[g] } : null;
}
export const liue = { LIUE, liueOf };
