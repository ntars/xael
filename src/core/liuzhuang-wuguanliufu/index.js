/**
 * src/core/liuzhuang-wuguanliufu/index.js —— 柳庄五官六府（《柳庄相法》）
 *
 * 规则 ID：114-liuzhuang-wuguanliufu-001（五官六府）
 * 原句：《柳庄相法》「五官：眉为保寿官，眼为监察官，鼻为审判官，耳为采听官，口为出纳官。六府：天仓为上二府，颧骨为中二府，地库为下二府。」
 * 抽取：五官、六府配属逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const WUGUAN_LZ = { 眉: '保寿官', 眼: '监察官', 鼻: '审判官', 耳: '采听官', 口: '出纳官' };
export const LIUFU_LZ = { 天仓: '上二府', 颧骨: '中二府', 地库: '下二府' };

export function lzWuguanLiufuOf(q) {
  const s = String(q || '').trim();
  const a = Object.keys(WUGUAN_LZ).find((k) => s === k || s.includes(k));
  if (a) return { 类: '五官', 部: a, 名: WUGUAN_LZ[a] };
  const b = Object.keys(LIUFU_LZ).find((k) => s === k || s.includes(k));
  if (b) return { 类: '六府', 部: b, 名: LIUFU_LZ[b] };
  return null;
}
export const liuzhuangWuguanLiufu = { WUGUAN_LZ, LIUFU_LZ, lzWuguanLiufuOf };
