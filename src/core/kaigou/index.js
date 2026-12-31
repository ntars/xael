/**
 * src/core/kaigou/index.js —— 玉匣开沟吉日（《玉匣記》）
 *
 * 规则 ID：135-kaigou-001（开沟吉日）
 * 原句：《玉匣記》「开沟吉日：甲子，乙丑，辛未，己卯，庚辰，丙戌，戊申。宜开、平日。」
 * 抽取：七日逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const KAIGOU = ['甲子', '乙丑', '辛未', '己卯', '庚辰', '丙戌', '戊申'];
export function kaigouOf(gz) {
  const s = String(gz || '').trim();
  return { 日柱: s, 吉日: KAIGOU.includes(s) };
}
export const kaigou = { KAIGOU, kaigouOf };
