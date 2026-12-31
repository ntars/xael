/**
 * src/core/zaochuang/index.js —— 玉匣造床忌宿（《玉匣記》）
 *
 * 规则 ID：125-zaochuang-001（造床忌宿歌）
 * 原句：《玉匣記》「造床忌宿歌：心昂奎娄箕尾参，危宿逢之总不安；造床若犯此星宿，十个孩儿九个亡。」
 * 抽取：七宿逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const ZAOCHUANG_JISU = ['心', '昂', '奎', '娄', '箕', '尾', '参'];
export function zaochuangOf(xiu) {
  const x = String(xiu || '').trim().charAt(0);
  return { 宿: x, 忌: ZAOCHUANG_JISU.includes(x) };
}
export const zaochuang = { ZAOCHUANG_JISU, zaochuangOf };
