/**
 * src/core/moleying/index.js —— 公笃相法痣应（《公笃相法》）
 *
 * 规则 ID：57-moleying-001（痣位上应下口诀）
 * 原句：《公笃相法》「额应膝上胸面前，耳应股肱轮肘边，目后须知乳与腋，两颧多应少胁间，
 *   眉头项下两相应，颏底生痣足下全，唇应阴囊或股际，印堂偏应心窝前，手应螺骨曲膝内，
 *   腮应足肚是指间，人中脐部或脐内，具应玉茎真果然。」
 * 抽取：痣位与相应部位口诀，逐项照录；只作文本索引。
 * 证据档：B（原文口诀直列）
 */
export const YING = {
  额: '膝上、胸面前', 耳: '股肱、轮肘边', 目后: '乳与腋', 两颧: '少胁间',
  眉头: '项下', 颏底: '足下', 唇: '阴囊或股际', 印堂: '心窝前',
  手: '螺骨、曲膝内', 腮: '足肚、指间', 人中: '脐部或脐内',
};

export function yingOf(part) {
  const s = String(part || '').trim();
  const k = Object.keys(YING).find((x) => s.includes(x));
  return k ? { 痣位: k, 相应: YING[k] } : null;
}
export const moleying = { YING, yingOf };
