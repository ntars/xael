/**
 * src/core/wuyue/index.js —— 神相五岳四渎（《神相全编》）
 *
 * 规则 ID：96-wuyue-001（五岳四渎）
 * 原句：《神相全编》「五岳四渎定高深。左颧泰岳，右额华岳，额为衡岳，颊为恒岳，鼻为嵩岳。耳为江、目为河、口为准、鼻为汉。」
 * 抽取：五岳四渎配属，逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const WUYUE = { 左颧: '泰岳', 右额: '华岳', 额: '衡岳', 颊: '恒岳', 鼻: '嵩岳' };
export const SIDU = { 耳: '江', 目: '河', 口: '准', 鼻: '汉' };

export function wuyueOf(q) {
  const s = String(q || '').trim();
  const w = Object.keys(WUYUE).find((k) => s === k || s.includes(k));
  if (w) return { 类: '五岳', 部: w, 名: WUYUE[w] };
  const d = Object.keys(SIDU).find((k) => s === k || s.includes(k));
  if (d) return { 类: '四渎', 部: d, 名: SIDU[d] };
  return null;
}
export const wuyue = { WUYUE, SIDU, wuyueOf };
