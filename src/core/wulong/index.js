/**
 * src/core/wulong/index.js —— 入地眼五龙难下（《入地眼全书》）
 *
 * 规则 ID：43-wulong-001（五龙难下）
 * 原句：《入地眼全书》「二十四龙惟有五龙难下：一亥龙，左乾右壬；一辛龙，左酉右戌；一午龙，左丙右丁；
 *   一巽龙，左辰右巳；一卯龙，左甲右乙。此五龙阴阳驳杂，兼带煞气。」
 * 抽取：五龙（亥、辛、午、巽、卯）及其左右兼位，逐项照录；只作龙位条文索引。
 * 证据档：B（原文五龙左右直列）
 */
export const WULONG = {
  亥: { 左: '乾', 右: '壬' },
  辛: { 左: '酉', 右: '戌' },
  午: { 左: '丙', 右: '丁' },
  巽: { 左: '辰', 右: '巳' },
  卯: { 左: '甲', 右: '乙' },
};
export function wulongOf(long) {
  const k = String(long || '').trim().charAt(0);
  return WULONG[k] ? { 龙: k, ...WULONG[k] } : null;
}
export const wulong = { WULONG, wulongOf };
