/**
 * src/core/shenhao/index.js —— 玉匣神号鬼哭日（《玉匣記》）
 *
 * 规则 ID：62-shenhao-001（神号日 / 鬼哭日）
 * 原句：《玉匣記》「神号日：正月戌日，二月亥日，三月子日，四月丑日，五月寅日，六月卯日，七月辰日，八月巳日，九月午日，十月未日，十一月申日，十二月酉日；
 *   鬼哭日：正月未日，二月戌日，三月辰日，四月寅日，五月午日，六月子日，七月酉日，八月申日，九月巳日，十月亥日，十一月丑日，十二月卯日。」
 * 抽取：十二月神号日支与鬼哭日支两表；按农历月与日支核对；只作条文索引。
 * 证据档：B（原文两表直列）
 */
export const SHENHAO = { 1: '戌', 2: '亥', 3: '子', 4: '丑', 5: '寅', 6: '卯', 7: '辰', 8: '巳', 9: '午', 10: '未', 11: '申', 12: '酉' };
export const GUIKU = { 1: '未', 2: '戌', 3: '辰', 4: '寅', 5: '午', 6: '子', 7: '酉', 8: '申', 9: '巳', 10: '亥', 11: '丑', 12: '卯' };

export function shenhaoOf(month, dayZhi) {
  const m = Number(month);
  if (!Number.isInteger(m) || m < 1 || m > 12) return null;
  const z = String(dayZhi || '').trim().charAt(0);
  return { 月: m, 日支: z, 神号日: SHENHAO[m] === z, 鬼哭日: GUIKU[m] === z };
}
export const shenhao = { SHENHAO, GUIKU, shenhaoOf };
