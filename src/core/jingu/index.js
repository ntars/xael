/**
 * src/core/jingu/index.js —— 玉匣浸谷吉日（《玉匣記》）
 *
 * 规则 ID：139-jingu-001（浸谷吉日）
 * 原句：《玉匣記》「浸谷吉日：甲戌，乙亥，壬午，乙酉，壬辰，乙卯。」
 * 抽取：六日逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const JINGU = ['甲戌', '乙亥', '壬午', '乙酉', '壬辰', '乙卯'];
export function jinguOf(gz) {
  const s = String(gz || '').trim();
  return { 日柱: s, 吉日: JINGU.includes(s) };
}
export const jingu = { JINGU, jinguOf };
