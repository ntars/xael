/**
 * src/core/shuihen/index.js —— 玉匣水痕日（《玉匣記》）
 *
 * 规则 ID：71-shuihen-001（水痕日）
 * 原句：《玉匣記》「水痕日：忌造酒、合酱。大月：初一、初七、十一、十七、二十三、三十；小月：初三、初七、十二、二十六。」
 * 抽取：大月六日、小月四日，逐项照录；只作条文索引。
 * 证据档：B（原文水痕日表直列）
 */
export const SHUIHEN = { 大月: [1, 7, 11, 17, 23, 30], 小月: [3, 7, 12, 26] };
export function shuihenOf(size, day) {
  const key = String(size || '').includes('小') ? '小月' : '大月';
  const d = Number(day);
  return { 月: key, 日: d, 命中: SHUIHEN[key].includes(d) };
}
export const shuihen = { SHUIHEN, shuihenOf };
