/**
 * src/core/tieguandao-maofa/index.js —— 铁关刀毛发所属（《神相铁关刀》）
 *
 * 规则 ID：106-tieguandao-maofa-001（毛发所属 / 涎精汗泪溺所属）
 * 原句：《神相铁关刀》「发属心，心火上炎，故生发于头上也。眉属肝，肝木性横，故生眉也。毛属脾，脾土旺四时，故生毛偏四支也。鼻毛属肺，肺金主敛，故鼻毛独生于鼻孔内也。须属肾，肾水润下，故生须而下垂。」
 *   「涎由肺生……精由肾生……汗由心生……泪涕由肺生……溺由脾生。」
 * 抽取：毛发与五液所属脏腑，逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const MAOFA = { 发: '心', 眉: '肝', 毛: '脾', 鼻毛: '肺', 须: '肾' };
export const JINYE = { 涎: '肺', 精: '肾', 汗: '心', 泪: '肺', 溺: '脾' };

export function maofaOf(part) {
  const s = String(part || '').trim();
  const a = Object.keys(MAOFA).find((k) => s === k || s.includes(k));
  if (a) return { 类: '毛发', 部: a, 属: MAOFA[a] };
  const b = Object.keys(JINYE).find((k) => s === k || s.includes(k));
  if (b) return { 类: '五液', 部: b, 属: JINYE[b] };
  return null;
}
export const maofa = { MAOFA, JINYE, maofaOf };
