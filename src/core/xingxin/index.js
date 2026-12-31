/**
 * src/core/xingxin/index.js —— 地理醒心录龙虎十格（《地理醒心录》）
 *
 * 规则 ID：42-xingxin-001（龙虎十吉格十凶格）
 * 原句：《地理醒心录》「十吉格曰：降伏、比和、逊让、排衙、带印、带笏、带剑、带牙刀、交会、开睁是也；
 *   十凶格曰：相斗、相吞、相射、飞走、推车、折臂、反背、短缩、顺撺、交路是也。」
 * 抽取：十吉格、十凶格名目，逐项照录；只作峦头格名索引，不作现实吉凶建议。
 * 证据档：B（原文十格名目直列）
 */
export const JI_GE = ['降伏', '比和', '逊让', '排衙', '带印', '带笏', '带剑', '带牙刀', '交会', '开睁'];
export const XIONG_GE = ['相斗', '相吞', '相射', '飞走', '推车', '折臂', '反背', '短缩', '顺撺', '交路'];

export function geOf(name) {
  const q = String(name || '').trim();
  if (JI_GE.includes(q)) return { 格: q, 类: '十吉格' };
  if (XIONG_GE.includes(q)) return { 格: q, 类: '十凶格' };
  return null;
}
export const xingxin = { JI_GE, XIONG_GE, geOf };
