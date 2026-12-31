/**
 * src/core/tianfan/index.js —— 玉匣天翻地覆时（《玉匣記》）
 *
 * 规则 ID：64-tianfan-001（十二月天翻地覆时）
 * 原句：《玉匣記》「天翻地覆时：正月巳亥时，二月辰戌时，三月申酉时，四月巳申时，五月丑卯时，
 *   六月子午时，七月酉亥时，八月辰戌时，九月卯酉时，十月辰午时，十一月寅未时，十二月卯巳时。」
 * 抽取：十二月各二时支，按月核对；只作条文索引。
 * 证据档：B（原文十二月时辰表直列）
 */
export const TIANFAN = {
  1: ['巳', '亥'], 2: ['辰', '戌'], 3: ['申', '酉'], 4: ['巳', '申'],
  5: ['丑', '卯'], 6: ['子', '午'], 7: ['酉', '亥'], 8: ['辰', '戌'],
  9: ['卯', '酉'], 10: ['辰', '午'], 11: ['寅', '未'], 12: ['卯', '巳'],
};

export function tianfanOf(month, hourZhi) {
  const m = Number(month);
  if (!Number.isInteger(m) || m < 1 || m > 12) return null;
  const z = String(hourZhi || '').trim().charAt(0);
  return { 月: m, 时支: z, 时: TIANFAN[m], 命中: (TIANFAN[m] || []).includes(z) };
}
export const tianfan = { TIANFAN, tianfanOf };
