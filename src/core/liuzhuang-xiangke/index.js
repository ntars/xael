/**
 * src/core/liuzhuang-xiangke/index.js —— 柳庄五行相克（《柳庄相法》）
 *
 * 规则 ID：115-liuzhuang-xiangke-001（五行相克）
 * 原句：《柳庄相法》「额高耳反，火克金，父母家财总是空；口大额尖，水克火，一交十五身受苦；鼻大口小，土克水，三十三四离乡间。」
 * 抽取：三组形相克应逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const XIANGKE = [
  { 相: '额高耳反', 克: '火克金', 断: '父母家财总是空' },
  { 相: '口大额尖', 克: '水克火', 断: '一交十五身受苦' },
  { 相: '鼻大口小', 克: '土克水', 断: '三十三四离乡间' },
];
export function xiangkeOf(q) {
  const s = String(q || '').trim();
  return XIANGKE.find((x) => x.相.includes(s) || s.includes(x.相) || x.克 === s || s.includes(x.克)) || null;
}
export const liuzhuangXiangke = { XIANGKE, xiangkeOf };
