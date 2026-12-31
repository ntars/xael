/**
 * src/core/yueji/index.js —— 玉匣月忌（《玉匣記》）
 *
 * 规则 ID：60-yueji-001（月忌日与杨公忌日）
 * 原句：《玉匣記》「月忌日：初五、十四、二十三，年年月月在人间。」「杨公忌日：正月十三，二月十一，三月初九，
 *   四月初七，五月初五，六月初二，七月初一、二十九，八月二十七，九月二十五，十月二十三，十一月二十一，十二月十九。」
 * 抽取：月忌日三辰与杨公忌日十二月表；按农历月、日核对；只作条文索引。
 * 证据档：B（原文月忌歌与杨公忌日表直列）
 */
export const YUEJI = [5, 14, 23];
export const YANGGONG = {
  1: [13], 2: [11], 3: [9], 4: [7], 5: [5], 6: [2],
  7: [1, 29], 8: [27], 9: [25], 10: [23], 11: [21], 12: [19],
};

export function yuejiOf(month, day) {
  const m = Number(month), d = Number(day);
  if (!Number.isInteger(m) || m < 1 || m > 12 || !Number.isInteger(d)) return null;
  return { 月: m, 日: d, 月忌日: YUEJI.includes(d), 杨公忌日: (YANGGONG[m] || []).includes(d) };
}
export const yueji = { YUEJI, YANGGONG, yuejiOf };
