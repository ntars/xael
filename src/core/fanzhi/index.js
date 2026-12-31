/**
 * src/core/fanzhi/index.js —— 玉匣反支日（《玉匣記》）
 *
 * 规则 ID：82-fanzhi-001（反支日）
 * 原句：《玉匣記》「初一子丑初六反支，初一寅卯初五反支，初一辰巳初四反支，初一午未初三反支，初一申酉初二反支，初一戌亥本日反支。」
 * 抽取：农历初一所值日支 → 反支日；逐项照录；只作条文索引。
 * 证据档：B（原文反支日直列）
 */
export const FANZHI = {
  子: 6, 丑: 6, 寅: 5, 卯: 5, 辰: 4, 巳: 4,
  午: 3, 未: 3, 申: 2, 酉: 2, 戌: 1, 亥: 1,
};
export function fanzhiOf(zhi) {
  const z = String(zhi || '').trim().charAt(0);
  return FANZHI[z] ? { 初一: z, 反支日: FANZHI[z] } : null;
}
export const fanzhi = { FANZHI, fanzhiOf };
