/**
 * src/core/taohua/index.js —— 三命桃花红艳（《三命通会》）
 *
 * 规则 ID：92-taohua-001（桃花煞 / 红艳煞）
 * 原句：《三命通会》「桃花红艳煞：亥卯未在子，巳酉丑在午，寅午戌在卯，申子辰在酉，为桃花煞；甲乙逢午、丙寅、丁未、戊子、己辰、庚戌、辛酉、壬巳、癸申，为红艳煞。」
 * 抽取：三合支桃花方与十干红艳支；逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const TAOHUA = { 亥: '子', 卯: '子', 未: '子', 巳: '午', 酉: '午', 丑: '午', 寅: '卯', 午: '卯', 戌: '卯', 申: '酉', 子: '酉', 辰: '酉' };
export const HONGYAN = { 甲: '午', 乙: '午', 丙: '寅', 丁: '未', 戊: '子', 己: '辰', 庚: '戌', 辛: '酉', 壬: '巳', 癸: '申' };

export function taohuaOf(zhi) {
  const z = String(zhi || '').trim().charAt(0);
  return TAOHUA[z] ? { 支: z, 桃花: TAOHUA[z] } : null;
}
export function hongyanOf(gan) {
  const g = String(gan || '').trim().charAt(0);
  return HONGYAN[g] ? { 干: g, 红艳: HONGYAN[g] } : null;
}
export const taohua = { TAOHUA, HONGYAN, taohuaOf, hongyanOf };
