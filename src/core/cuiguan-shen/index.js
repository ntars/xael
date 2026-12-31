/**
 * src/core/cuiguan-shen/index.js —— 催官四神八将（《催官篇》）
 *
 * 规则 ID：56-cuiguanshen-001（四神八将三火三阳）
 * 原句：《催官篇》「四神乾坤艮巽也，八将甲庚壬丙乙辛丁癸也，三火午为天官火，丙为地禄火，
 *   丁为人爵火也，三阳巽丙丁也。」
 * 抽取：四神（乾坤艮巽）、八将（甲庚壬丙乙辛丁癸）、三火（午天官火、丙地禄火、丁人爵火）、三阳（巽丙丁）。
 * 证据档：B（原文直列四神八将三火三阳；只作名物索引）
 */
export const SI_SHEN = ['乾', '坤', '艮', '巽'];
export const BA_JIANG = ['甲', '庚', '壬', '丙', '乙', '辛', '丁', '癸'];
export const SAN_HUO = { 午: '天官火', 丙: '地禄火', 丁: '人爵火' };
export const SAN_YANG = ['巽', '丙', '丁'];

export function cuiguanShenOf(q) {
  const s = String(q || '').trim().charAt(0);
  if (SI_SHEN.includes(s)) return { 类: '四神', 字: s };
  if (BA_JIANG.includes(s)) return { 类: '八将', 字: s };
  if (SAN_HUO[s]) return { 类: '三火', 字: s, 名: SAN_HUO[s] };
  if (SAN_YANG.includes(s)) return { 类: '三阳', 字: s };
  return null;
}
export const cuiguanShen = { SI_SHEN, BA_JIANG, SAN_HUO, SAN_YANG, cuiguanShenOf };
