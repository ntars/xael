/**
 * src/core/luowang/index.js —— 三命通会天罗地网（《三命通会》）
 *
 * 规则 ID：87-luowang-001（天罗地网）
 * 原句：《三命通会》「戌亥为天罗，辰巳为地网……火命人有天罗，水土命人有地网，余金木二命无之。」
 * 抽取：火命天罗（戌亥）、水土命地网（辰巳）、金木命无；逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const LUOWANG = { 火命: '天罗（戌亥）', 水土命: '地网（辰巳）', 金木命: '无' };
export function luowangOf(ming) {
  const s = String(ming || '').trim();
  const k = Object.keys(LUOWANG).find((x) => s === x || s.includes(x));
  return k ? { 命: k, 罗网: LUOWANG[k] } : null;
}
export const luowang = { LUOWANG, luowangOf };
