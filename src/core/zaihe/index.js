/**
 * src/core/zaihe/index.js —— 玉匣栽禾吉日（《玉匣記》）
 *
 * 规则 ID：141-zaihe-001（栽禾吉日）
 * 原句：《玉匣記》「栽禾吉日：庚午，壬申，癸酉，己卯，辛巳，壬午，癸未，甲午，癸卯，甲辰，己酉。宜开、收日。」
 * 抽取：十一日逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const ZAIHE = ['庚午', '壬申', '癸酉', '己卯', '辛巳', '壬午', '癸未', '甲午', '癸卯', '甲辰', '己酉'];
export function zaiheOf(gz) {
  const s = String(gz || '').trim();
  return { 日柱: s, 吉日: ZAIHE.includes(s) };
}
export const zaihe = { ZAIHE, zaiheOf };
