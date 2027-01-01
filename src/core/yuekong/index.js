/**
 * src/core/yuekong/index.js —— 三命月空（《三命通会》）
 *
 * 规则 ID：102-yuekong-001（月空）
 * 原句：《三命通会》「有月空，如寅午戌月壬，亥卯未月庚，申子辰月丙，巳酉丑月甲。」
 * 抽取：三合月组 → 月空干；逐组照录；只作条文索引。
 * 参证：《星学大成》论月空4/4 与三命通会表相符。
 * 证据档：B（原文直列）
 */
export const YUEKONG = { 寅午戌: '壬', 亥卯未: '庚', 申子辰: '丙', 巳酉丑: '甲' };
const GROUP = {};
for (const [g, v] of Object.entries(YUEKONG)) for (const z of g) GROUP[z] = g;

export function yuekongOf(zhi) {
  const z = String(zhi || '').trim().charAt(0);
  const g = GROUP[z];
  return g ? { 支: z, 组: g, 月空: YUEKONG[g] } : null;
}
export const yuekong = { YUEKONG, yuekongOf };
