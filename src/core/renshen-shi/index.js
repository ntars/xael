/**
 * src/core/renshen-shi/index.js —— 人神所在时（《玉匣記》）
 *
 * 规则 ID：63-renshen-shi-001（十二时人神）
 * 原句：《玉匣記》「子时踝，丑时头，寅时耳，卯时面，辰时项，巳时乳，午时胸肋，未时腹，申时心，酉时膝，戌时腰阴，亥时股。」
 * 抽取：十二时人神所在部位，逐项照录；只作针灸避忌索引。
 * 证据档：B（原文十二时表直列）
 */
export const RENSHEN_SHI = {
  子: '踝', 丑: '头', 寅: '耳', 卯: '面', 辰: '项', 巳: '乳',
  午: '胸肋', 未: '腹', 申: '心', 酉: '膝', 戌: '腰阴', 亥: '股',
};
export function renshenShiOf(zhi) {
  const z = String(zhi || '').trim().charAt(0);
  return RENSHEN_SHI[z] ? { 时: z, 部位: RENSHEN_SHI[z] } : null;
}
export const renshenShi = { RENSHEN_SHI, renshenShiOf };
