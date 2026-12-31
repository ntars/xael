/**
 * src/core/hejiang/index.js —— 玉匣合酱吉日（《玉匣記》）
 *
 * 规则 ID：129-hejiang-001（合酱吉日）
 * 原句：《玉匣記》「合酱吉日：丙寅，丁卯，戊子，丙申，乙未。忌水痕日，不生虫。」
 * 抽取：五日逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const HEJIANG = ['丙寅', '丁卯', '戊子', '丙申', '乙未'];
export function hejiangOf(gz) {
  const s = String(gz || '').trim();
  return { 日柱: s, 吉日: HEJIANG.includes(s) };
}
export const hejiang = { HEJIANG, hejiangOf };
