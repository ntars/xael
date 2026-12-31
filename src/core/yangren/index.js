/**
 * src/core/yangren/index.js —— 三命羊刃飞刃（《三命通会》）
 *
 * 规则 ID：116-yangren-001（羊刃 / 飞刃）
 * 原句：《三命通会》「禄前一辰为羊刃，对冲为飞刃……卯者甲之正位……辰者乙之正位……午者丙之正位……未者丁之正位……酉者庚之正位……戌者辛之正位……子者壬之正位……丑者癸之正位。」
 * 抽取：十干羊刃与对冲破刃；逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const YANGREN = { 甲: '卯', 乙: '辰', 丙: '午', 丁: '未', 戊: '午', 己: '未', 庚: '酉', 辛: '戌', 壬: '子', 癸: '丑' };
const CHONG = { 子: '午', 午: '子', 丑: '未', 未: '丑', 寅: '申', 申: '寅', 卯: '酉', 酉: '卯', 辰: '戌', 戌: '辰', 巳: '亥', 亥: '巳' };
export function yangrenOf(gan) {
  const g = String(gan || '').trim().charAt(0);
  const r = YANGREN[g];
  return r ? { 干: g, 羊刃: r, 飞刃: CHONG[r] } : null;
}
export const yangren = { YANGREN, yangrenOf };
