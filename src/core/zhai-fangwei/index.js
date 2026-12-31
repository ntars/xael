/**
 * src/core/zhai-fangwei/index.js —— 宅经二十四方位（《宅经》）
 *
 * 规则 ID：84-zhaijingfangwei-001（二十四方位名目）
 * 原句：《宅经》「乾天门……亥为天福龙尾，壬宅福、明堂，子吉昌，癸天仓，丑天府，艮鬼门，寅玉堂，
 *   甲宅德，卯大德，乙金匠，辰地府，巽风，巳朱雀，丙大祸，午死丧，丁罚狱、勾陈，未官狱，坤人门，申天刑，庚宅刑，酉刑狱，辛腾蛇，戌白虎。」
 * 抽取：二十四方位名目，逐项照录；只作条文索引。
 * 证据档：B（原文二十四方位直列）
 */
export const ZHAI_FANG = {
  乾: '天门', 亥: '天福龙尾', 壬: '宅福明堂', 子: '吉昌', 癸: '天仓', 丑: '天府',
  艮: '鬼门', 寅: '玉堂', 甲: '宅德', 卯: '大德', 乙: '金匠', 辰: '地府',
  巽: '风门', 巳: '朱雀', 丙: '大祸', 午: '死丧', 丁: '罚狱勾陈', 未: '官狱',
  坤: '人门', 申: '天刑', 庚: '宅刑', 酉: '刑狱', 辛: '腾蛇', 戌: '白虎',
};

export function zhaiFangOf(q) {
  const s = String(q || '').trim();
  const k = Object.keys(ZHAI_FANG).find((x) => s === x || s.includes(x + '方') || s.includes(ZHAI_FANG[x]));
  return k ? { 方: k, 名: ZHAI_FANG[k] } : null;
}
export const zhaiFang = { ZHAI_FANG, zhaiFangOf };
