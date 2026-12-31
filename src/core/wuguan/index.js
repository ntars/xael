/**
 * src/core/wuguan/index.js —— 神相全编五官（《神相全编》）
 *
 * 规则 ID：98-wuguan-001（五官）
 * 原句：《神相全编》「眉为保寿官，眼为监察官，鼻为审判官，耳为采听官，口为出纳官。」
 * 抽取：五官配属，逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const WUGUAN = { 眉: '保寿官', 眼: '监察官', 鼻: '审判官', 耳: '采听官', 口: '出纳官' };
export function wuguanOf(part) {
  const s = String(part || '').trim().charAt(0);
  return WUGUAN[s] ? { 官: s, 名: WUGUAN[s] } : null;
}
export const wuguan = { WUGUAN, wuguanOf };
