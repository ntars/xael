/**
 * src/core/wenchang/index.js —— 三命通会文昌贵人（《三命通会》）
 *
 * 规则 ID：89-wenchang-001（文昌贵人）
 * 原句：《三命通会》「甲人蛇口乙猪头，丙狗丁龙戊向猴，己午庚寅辛未贵，六壬卯位癸逢牛。」
 * 抽取：日干查文昌支：甲巳、乙亥、丙戌、丁辰、戊申、己午、庚寅、辛未、壬卯、癸丑；只作条文索引。
 * 证据档：B（原文诗诀直列）
 */
export const WENCHANG = { 甲: '巳', 乙: '亥', 丙: '戌', 丁: '辰', 戊: '申', 己: '午', 庚: '寅', 辛: '未', 壬: '卯', 癸: '丑' };
export function wenchangOf(gan) {
  const g = String(gan || '').trim().charAt(0);
  return WENCHANG[g] ? { 干: g, 文昌: WENCHANG[g] } : null;
}
export const wenchang = { WENCHANG, wenchangOf };
