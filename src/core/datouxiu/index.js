/**
 * src/core/datouxiu/index.js —— 玉匣大偷修日（《玉匣記》）
 *
 * 规则 ID：101-datouxiu-001（大偷修日）
 * 原句：《玉匣記》「附大偷修日：壬子、癸丑、丙辰、丁巳、戊午、己未、庚申、辛酉。以上八日，凶神朝天，可并工修造。郑氏曰：丙辰、丁巳、戊午、己未、庚申、辛酉，以上六日，八方俱白，凡有动作等事皆无妨。」
 * 抽取：大偷修八日与郑氏六日，逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const DAY8 = ['壬子', '癸丑', '丙辰', '丁巳', '戊午', '己未', '庚申', '辛酉'];
export const DAY6 = ['丙辰', '丁巳', '戊午', '己未', '庚申', '辛酉'];
export function datouxiuOf(gz) {
  const s = String(gz || '').trim();
  return { 日柱: s, 八日: DAY8.includes(s), 六日: DAY6.includes(s) };
}
export const datouxiu = { DAY8, DAY6, datouxiuOf };
