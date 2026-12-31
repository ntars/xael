/**
 * src/core/tieguandao/index.js —— 神相铁关刀相气三才（《神相铁关刀》）
 *
 * 规则 ID：49-tieguandao-001（相气三才与气色）
 * 原句：《神相铁关刀》相气秘诀「气与色不同，色属虚，气属实；气从骨来，色从肉现；有色无气不发，有气无色终荣。
 *   天地人三才，自额至眉为天，自眉至准为人，自人中至地阁为地。」
 * 抽取：气色虚实与来源、三才部位，逐项照录；只作条文索引，不作现实吉凶建议。
 * 证据档：B（原文相气秘诀直列）
 */
export const SANCAI = {
  天: '额至眉',
  人: '眉至准',
  地: '人中至地阁',
};
export const QI_SE = [
  ['气', '实', '从骨来'],
  ['色', '虚', '从肉现'],
];

export function sancaiOf(part) {
  const k = String(part || '').trim().charAt(0);
  return SANCAI[k] ? { 才: k, 部位: SANCAI[k] } : null;
}
export const tieguandao = { SANCAI, QI_SE, sancaiOf };
