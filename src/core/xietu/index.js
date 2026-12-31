/**
 * src/core/xietu/index.js —— 玉匣谢土吉日（《玉匣記》）
 *
 * 规则 ID：136-xietu-001（谢土吉日）
 * 原句：《玉匣記》「谢土吉日：庚午，丁丑，甲申，癸巳，庚子，丁未，甲寅，癸亥。」
 * 抽取：八日逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const XIETU = ['庚午', '丁丑', '甲申', '癸巳', '庚子', '丁未', '甲寅', '癸亥'];
export function xietuOf(gz) {
  const s = String(gz || '').trim();
  return { 日柱: s, 吉日: XIETU.includes(s) };
}
export const xietu = { XIETU, xietuOf };
