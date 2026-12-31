/**
 * src/core/pinji/index.js —— 公笃相法十品（《公笃相法》）
 *
 * 规则 ID：110-pinji-001（相法品级说）
 * 原句：《公笃相法》「相法品级说：一品仙佛格……二品圣贤格……三品帝王格……四品名士格……五品寿考康宁格……六品清闲无缺格……七品公侯将相格……八品富贵双全格……九品有富无贵格……十品有贵无当格……农工商贾、孤贫夭贱，不列品。」
 * 抽取：十品名目逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const PINJI = [
  '一品仙佛格', '二品圣贤格', '三品帝王格', '四品名士格', '五品寿考康宁格',
  '六品清闲无缺格', '七品公侯将相格', '八品富贵双全格', '九品有富无贵格', '十品有贵无当格',
];
export function pinjiOf(q) {
  const s = String(q || '').trim();
  return PINJI.find((x) => x === s || x.includes(s) || s.includes(x.slice(0, 2))) || null;
}
export const pinji = { PINJI, pinjiOf };
