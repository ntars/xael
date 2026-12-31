/**
 * src/core/zangshu/index.js —— 葬书四势五害（《葬书》）
 *
 * 规则 ID：45-zangshu-001（四势五害）
 * 原句：《葬书》「四势朝明，五害不亲。四势即龙、虎、主、客也……五害者，童、断、石、独、过也。」
 *   「玄武垂头，朱雀翔舞，青龙蜿蜒，白虎驯俯。」
 * 抽取：四势（龙、虎、主、客）、五害（童、断、石、独、过）与四兽吉形，逐项照录。
 * 证据档：B（原文直列四势五害与四兽吉形；只作条文索引）
 */
export const SI_SHI = ['龙', '虎', '主', '客'];
export const WU_HAI = ['童', '断', '石', '独', '过'];
export const SI_SHOU = { 玄武: '垂头', 朱雀: '翔舞', 青龙: '蜿蜒', 白虎: '驯俯' };

export function zangshuOf(q) {
  const s = String(q || '').trim();
  if (SI_SHOU[s]) return { 兽: s, 吉形: SI_SHOU[s] };
  if (SI_SHI.includes(s)) return { 势: s };
  if (WU_HAI.includes(s)) return { 害: s };
  return null;
}
export const zangshu = { SI_SHI, WU_HAI, SI_SHOU, zangshuOf };
