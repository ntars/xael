/**
 * src/core/tianyuan/index.js —— 天元五歌三元方位（《天元五歌》）
 *
 * 规则 ID：48-tianyuan-001（上元下元旺方）
 * 原句：《天元五歌》「上元离坤兑巽，下元以乾艮震坎分配于玄空二十四山中。」
 * 抽取：上元四卦（离、坤、兑、巽）与下元四卦（乾、艮、震、坎），逐项照录；只作方位归类。
 * 证据档：B（原文直列上元下元四卦；只作方位索引）
 */
export const SANYUAN_FANG = {
  上元: ['离', '坤', '兑', '巽'],
  下元: ['乾', '艮', '震', '坎'],
};

export function tianyuanOf(fang) {
  const s = String(fang || '').trim();
  for (const [k, list] of Object.entries(SANYUAN_FANG)) if (list.includes(s)) return { 方: s, 元: k };
  return null;
}
export const tianyuan = { SANYUAN_FANG, tianyuanOf };
