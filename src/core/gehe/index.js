/**
 * src/core/gehe/index.js —— 玉匣割禾吉日（《玉匣記》）
 *
 * 规则 ID：142-gehe-001（割禾吉日）
 * 原句：《玉匣記》「割禾吉日：庚午，壬申，癸酉，己卯，辛巳，壬午，癸未，甲午，癸卯，甲辰，己酉。宜收、成、开日。」
 * 抽取：十一日逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const GEHE = ['庚午', '壬申', '癸酉', '己卯', '辛巳', '壬午', '癸未', '甲午', '癸卯', '甲辰', '己酉'];
export function geheOf(gz) {
  const s = String(gz || '').trim();
  return { 日柱: s, 吉日: GEHE.includes(s) };
}
export const gehe = { GEHE, geheOf };
