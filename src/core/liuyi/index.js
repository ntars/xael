/**
 * src/core/liuyi/index.js —— 玉匣六仪三奇（《玉匣記》）
 *
 * 规则 ID：85-liuyi-001（六仪日 / 三奇日）
 * 原句：《玉匣記》「三奇日：乙、丙、丁。六仪是戊、己、庚、辛、壬、癸。」
 * 抽取：三奇三日干、六仪六日干，逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const LIUYI = ['戊', '己', '庚', '辛', '壬', '癸'];
export const SANQI_RI = ['乙', '丙', '丁'];

export function liuyiOf(gan) {
  const g = String(gan || '').trim().charAt(0);
  if (LIUYI.includes(g)) return { 类: '六仪', 干: g };
  if (SANQI_RI.includes(g)) return { 类: '三奇', 干: g };
  return null;
}
export const liuyi = { LIUYI, SANQI_RI, liuyiOf };
