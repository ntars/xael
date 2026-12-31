/**
 * src/core/taiyi-jing/index.js —— 太乙九宫行宫（《太乙金镜式经》）
 *
 * 规则 ID：24-taiyi-jing-001（推太乙所在法）
 * 原句：《太乙金镜式经》「积太乙所在法」「置上元积年，以周纪法三百六十去之，不尽，以元法七十二去之，
 *   又不尽，以太乙小周法二十四除之，又不尽，以三约之为宫数，不满为入宫以来年数。其宫数命起一宫，
 *   顺行八宫，不游中五，算外，即得太乙所在及入宫以来年数也。」
 * 锚点：同卷「大唐开元十二年甲子岁积得一百九十三万七千二百八十一算」「上考往古每年减一算，下检将来每年加一算」。
 * 抽取：积年 → 周纪 360 → 元法 72 → 小周 24 → 三约取宫数（八宫：1,2,3,4,6,7,8,9，不游中五）与入宫年数。
 * 口径：24 年小周分 8 宫、每宫 3 年；余数 1–24 按 1 起算（余 0 作 24），第 1–3 年在一宫、第 4–6 年在二宫……
 *   即 palaceIdx = floor((pos-1)/3)，yearsIn = (pos-1)%3 + 1。
 * 对拍：
 *   · 开元十二年甲子积年 1937281 → 太乙在一宫、入宫 1 年（一宫起算）。
 *   · 原书日计算例：梁天监三年甲申岁六月八日积日 707501061 → 余 261/45/21，三约宫数 7 → 太乙在八宫
 *     （与原文「今日太乙在八宫」相符；261/60 得 4 余 21 → 入第五纪）。
 *   · 《太乙秘书》「定主客胜负阳局七十二局」阳局 72 局太乙宫位循环（在库节录 67 局）逐局对拍全符；
 *     局号 = 积年 mod 72（1 起），724 甲子为局 49 → 一宫，2005 乙酉为局 34 → 四宫。
 * 异文：底本「推上元积年」另见「到唐开元十五年甲子岁通前计四万八百一算」一句，与「开元十二年甲子积
 *   一百九十三万七千二百八十一算」不合；本仓以开元十二年甲子 1937281 为锚，不取前句。
 * 证据档：A（规则/锚点/算例原文直证，并与《太乙秘书》阳局七十二局逐局对拍）。
 */
export const TAIYI_ANCHOR_YEAR = 724;
export const TAIYI_ANCHOR_JINIAN = 1937281;
export const TAIYI_PALACES = [1, 2, 3, 4, 6, 7, 8, 9];

/** 公历年 → 上元积年（按开元十二年甲子锚点，每年加一算） */
export function taiyiJinianOfYear(year) {
  return TAIYI_ANCHOR_JINIAN + (Number(year) - TAIYI_ANCHOR_YEAR);
}

/**
 * 积年（同法亦用于积月/积日）→ 太乙所在宫与入宫年数。
 * 24 年小周 8 宫、每宫 3 年：余数 1–24（0 作 24）按第 1–3 年一宫、第 4–6 年二宫……顺行不游中五。
 * 2026-12-31 第二十三辑校正：旧实现以 floor(n/3) 取宫，n=21 误作 9 宫、n=0 误作 1 宫；
 * 按原书梁天监三年算例（n=21 → 八宫）与《太乙秘书》阳局七十二局逐局对拍，改为 1 起 3 年分宫。
 */
export function taiyiPalaceOfJinian(jinian) {
  let n = Number(jinian);
  if (!Number.isFinite(n)) return null;
  n = ((n % 360) + 360) % 360;
  n = n % 72;
  n = n % 24;
  const pos = ((n - 1) % 24 + 24) % 24 + 1; // 1..24，余 0 作 24
  const palaceIdx = Math.floor((pos - 1) / 3);
  const yearsIn = ((pos - 1) % 3) + 1;
  return { jinian, palace: TAIYI_PALACES[palaceIdx], yearsIn, residue: n };
}

/** 公历年 → 太乙所在宫 */
export function taiyiPalaceOfYear(year) {
  return taiyiPalaceOfJinian(taiyiJinianOfYear(year));
}

export const taiyiJing = { TAIYI_ANCHOR_YEAR, TAIYI_ANCHOR_JINIAN, TAIYI_PALACES, taiyiJinianOfYear, taiyiPalaceOfJinian, taiyiPalaceOfYear };
