/**
 * src/core/ganzhi-wuxing/index.js —— 玉匣干支五行（《玉匣記》）
 *
 * 规则 ID：133-ganzhi-wuxing-001（天干五行 / 地支五行）
 * 原句：《玉匣記》「天干五行：甲乙东方木，丙丁南方火，庚辛西方金，壬癸北方水，戊己中央土。地支五行：亥子北方水，寅卯东方木，巳午南方火，申酉西方金，辰戌丑未中央土。」
 * 抽取：天干、地支五行逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const GAN_WUXING = { 甲: '木', 乙: '木', 丙: '火', 丁: '火', 戊: '土', 己: '土', 庚: '金', 辛: '金', 壬: '水', 癸: '水' };
export const ZHI_WUXING = { 子: '水', 丑: '土', 寅: '木', 卯: '木', 辰: '土', 巳: '火', 午: '火', 未: '土', 申: '金', 酉: '金', 戌: '土', 亥: '水' };
export function ganzhiWuxingOf(ch) {
  const c = String(ch || '').trim().charAt(0);
  if (GAN_WUXING[c]) return { 类: '天干', 字: c, 行: GAN_WUXING[c] };
  if (ZHI_WUXING[c]) return { 类: '地支', 字: c, 行: ZHI_WUXING[c] };
  return null;
}
export const ganzhiWuxing = { GAN_WUXING, ZHI_WUXING, ganzhiWuxingOf };
