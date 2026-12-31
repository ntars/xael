/**
 * src/core/taiyi-jing/index.js —— 太乙九宫行宫（《太乙金镜式经》）
 *
 * 规则 ID：24-taiyi-jing-001（推太乙所在法）
 * 原句：《太乙金镜式经》推太乙所在法「置上元积年，以周纪法三百六十去之，不尽，以元法七十二去之，
 *   又不尽，以太乙小周法二十四除之，又不尽，以三约之为宫数，不满为入宫以来年数。其宫数命起一宫，
 *   顺行八宫，不游中五，算外，即得太乙所在及入宫以来年数也。」
 * 锚点：同卷「大唐开元十二年甲子岁积得一百九十三万七千二百八十一算」「上考往古每年减一算，下检将来每年加一算」。
 * 抽取：积年 → 周纪 360 → 元法 72 → 小周 24 → 三约取宫数（八宫：1,2,3,4,6,7,8,9，不游中五）与入宫年数。
 * 证据档：B（推太乙所在法原文直证；上元积年取原书所载开元十二年甲子锚点）
 */
export const TAIYI_ANCHOR_YEAR = 724;
export const TAIYI_ANCHOR_JINIAN = 1937281;
export const TAIYI_PALACES = [1, 2, 3, 4, 6, 7, 8, 9];

/** 公历年 → 上元积年（按开元十二年甲子锚点，每年加一算） */
export function taiyiJinianOfYear(year) {
  return TAIYI_ANCHOR_JINIAN + (Number(year) - TAIYI_ANCHOR_YEAR);
}

/** 积年 → 太乙所在宫与入宫以来年数 */
export function taiyiPalaceOfJinian(jinian) {
  let n = Number(jinian);
  if (!Number.isFinite(n)) return null;
  n = ((n % 360) + 360) % 360;
  n = n % 72;
  n = n % 24;
  const palaceIdx = Math.floor(n / 3) % 8;
  const yearsIn = n % 3;
  return { jinian, palace: TAIYI_PALACES[palaceIdx], yearsIn, residue: n };
}

/** 公历年 → 太乙所在宫 */
export function taiyiPalaceOfYear(year) {
  return taiyiPalaceOfJinian(taiyiJinianOfYear(year));
}

export const taiyiJing = { TAIYI_ANCHOR_YEAR, TAIYI_ANCHOR_JINIAN, TAIYI_PALACES, taiyiJinianOfYear, taiyiPalaceOfJinian, taiyiPalaceOfYear };
