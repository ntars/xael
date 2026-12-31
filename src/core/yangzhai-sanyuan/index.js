/**
 * src/core/yangzhai-sanyuan/index.js —— 阳宅指南三元水方（《阳宅指南》）
 *
 * 规则 ID：74-yangzhaisanyuan-001（三元水方）
 * 原句：《阳宅指南》「下元流水在西南，屋近坤方良气酣；上元旺相在东北，屋近艮水二黑足。中元干异与中宫，三位之中瑞气浓。」
 * 抽取：上元（东北/艮）、下元（西南/坤）、中元（乾、巽、中宫，原文作「干异」）方位归类；只作条文索引。
 * 证据档：B（原文三元水方直列；中元原文「干异」按乾巽中宫释）
 */
export const SANYUAN_SHUI = {
  上元: { 方: '东北', 卦: '艮' },
  中元: { 方: '中宫', 卦: '乾、巽、中宫' },
  下元: { 方: '西南', 卦: '坤' },
};

export function sanyuanShuiOf(part) {
  const s = String(part || '').trim();
  const key = Object.keys(SANYUAN_SHUI).find((k) => s.includes(k));
  return key ? { 元: key, ...SANYUAN_SHUI[key] } : null;
}
export const yangzhaiSanyuan = { SANYUAN_SHUI, sanyuanShuiOf };
