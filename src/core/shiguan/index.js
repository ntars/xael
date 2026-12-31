/**
 * src/core/shiguan/index.js —— 神相全编十观（《神相全编》）
 *
 * 规则 ID：46-shiguan-001（相法十观）
 * 原句：《神相全编》「十观：一取威仪……二看敦重及精神……三取清浊……四看头圆顶额高……
 *   五看五岳及三停……六取五官六府……七取腰圆背厚……八取手足……九取声音与心田……」
 * 抽取：原书十观名目；底本节录存前九观，第十观原缺不收。
 * 证据档：B（原文观目直列；节录缺第十观如实标注）
 */
export const SHIGUAN = [
  { 序: 1, 名: '取威仪' },
  { 序: 2, 名: '看敦重及精神' },
  { 序: 3, 名: '取清浊' },
  { 序: 4, 名: '看头圆顶额高' },
  { 序: 5, 名: '看五岳及三停' },
  { 序: 6, 名: '取五官六府' },
  { 序: 7, 名: '取腰圆背厚' },
  { 序: 8, 名: '取手足' },
  { 序: 9, 名: '取声音与心田' },
];

export function shiguanOf(q) {
  const s = String(q || '').trim();
  const hit = SHIGUAN.find((x) => x.名 === s || s.includes(x.名) || s === String(x.序));
  return hit || null;
}
export const shiguan = { SHIGUAN, shiguanOf };
