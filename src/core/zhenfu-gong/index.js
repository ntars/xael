/**
 * src/core/zhenfu-gong/index.js —— 镇宅符供养日（《太上秘法镇宅灵符》）
 *
 * 规则 ID：76-zhenfugong-001（每月圣降之日与忌食）
 * 原句：《太上秘法镇宅灵符》「每月圣降之日：正月初七日、二月初八日、三月初三日圣诞、初九日、四月初四日、五月初五日、六月初七日、七月初七日、八月十三日、九月初九日、十月二十一日、十一月初七日、十二月二十七日。」「忌食：雁、鳗、龟、电、黑鲤、鳟鳝、生葱、韭、蒜、荽、牛、犬。」
 * 抽取：每月圣降日与忌食名录，逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const SHENGJIANG = [
  '正月初七', '二月初八', '三月初三（圣诞）', '三月初九', '四月初四', '五月初五',
  '六月初七', '七月初七', '八月十三', '九月初九', '十月二十一', '十一月初七', '十二月二十七',
];
export const JISHI = ['雁', '鳗', '龟', '电', '黑鲤', '鳟鳝', '生葱', '韭', '蒜', '荽', '牛', '犬'];

export function zhenfuGongOf(q) {
  const s = String(q || '').trim();
  const day = SHENGJIANG.find((x) => x.includes(s));
  const food = JISHI.find((x) => x === s || s.includes(x));
  return day || food ? { 日: day || null, 忌食: food || null } : null;
}
export const zhenfuGong = { SHENGJIANG, JISHI, zhenfuGongOf };
