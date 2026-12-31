/**
 * src/core/shuzhu/index.js —— 玉匣竖柱吉日（《玉匣記》）
 *
 * 规则 ID：117-shuzhu-001（竖柱吉日）
 * 原句：《玉匣記》「竖柱吉日：丙寅，辛巳，戊申，己亥，又宜寅、申、巳、亥为四柱日。」
 * 抽取：四日与四支日，逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const SHUZHU = ['丙寅', '辛巳', '戊申', '己亥'];
export const SIZHU = ['寅', '申', '巳', '亥'];
export function shuzhuOf(gz) {
  const s = String(gz || '').trim();
  return { 日柱: s, 吉日: SHUZHU.includes(s), 四柱日: SIZHU.some((z) => s.endsWith(z)) };
}
export const shuzhu = { SHUZHU, SIZHU, shuzhuOf };
