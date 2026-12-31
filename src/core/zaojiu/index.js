/**
 * src/core/zaojiu/index.js —— 玉匣造曲造酒吉日（《玉匣記》）
 *
 * 规则 ID：128-zaojiu-001（造曲吉日 / 造酒吉日）
 * 原句：《玉匣記》「造曲吉日：辛未，乙未，庚子，三伏日。造酒吉日：丁卯，癸未，庚午，甲午，己未。」
 * 抽取：造曲三日与三伏、造酒五日逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const ZAOQU = ['辛未', '乙未', '庚子'];
export const ZAOJIU_DAY = ['丁卯', '癸未', '庚午', '甲午', '己未'];
export function zaojiuOf(gz) {
  const s = String(gz || '').trim();
  return { 日柱: s, 造曲: ZAOQU.includes(s), 造酒: ZAOJIU_DAY.includes(s) };
}
export const zaojiu = { ZAOQU, ZAOJIU_DAY, zaojiuOf };
