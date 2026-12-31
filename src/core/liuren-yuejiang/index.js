/**
 * src/core/liuren-yuejiang/index.js —— 六壬十二月将（《六壬心镜》）
 *
 * 规则 ID：28-liurenyuejiang-001（十二月将名与所属支）
 * 原句：《六壬心镜》「登明亥神，河魁戌神，从魁酉神，传送申神，小吉未神，胜光午神，
 *   太乙巳神，天罡辰神，太冲卯神，功曹寅神，大吉丑神，神后子神。」
 * 抽取：十二月将名与十二支对应，逐项照录；只作月将名物索引，起课仍以六壬课式为准。
 * 证据档：B（原文直列十二月将；只作名物索引）
 */
export const YUEJIANG = [
  { 将: '登明', 支: '亥' }, { 将: '河魁', 支: '戌' }, { 将: '从魁', 支: '酉' }, { 将: '传送', 支: '申' },
  { 将: '小吉', 支: '未' }, { 将: '胜光', 支: '午' }, { 将: '太乙', 支: '巳' }, { 将: '天罡', 支: '辰' },
  { 将: '太冲', 支: '卯' }, { 将: '功曹', 支: '寅' }, { 将: '大吉', 支: '丑' }, { 将: '神后', 支: '子' },
];
const BY_NAME = Object.fromEntries(YUEJIANG.map((x) => [x.将, x]));
const BY_ZHI = Object.fromEntries(YUEJIANG.map((x) => [x.支, x]));

export function yuejiangOf(q) {
  const s = String(q || '').trim();
  if (BY_NAME[s]) return { ...BY_NAME[s] };
  if (BY_ZHI[s]) return { ...BY_ZHI[s] };
  return null;
}
export const liurenYuejiang = { YUEJIANG, yuejiangOf };
