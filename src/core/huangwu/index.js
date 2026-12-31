/**
 * src/core/huangwu/index.js —— 玉匣四废荒芜（《玉匣記》）
 *
 * 规则 ID：83-huangwu-001（四废 / 荒芜日）
 * 原句：《玉匣記》「如春三月则以巳、酉、丑为荒芜，夏三月以申、子、辰为荒芜，秋三月以亥、卯、未为荒芜，冬三月以寅、午、戌为荒芜。
 *   然正月止忌巳日，二月止忌酉日，三月止忌丑日为准，余三季仿此。四废、荒芜相兼，尤凶。春月酉日，夏月子日，秋月卯日，冬月午日。」
 * 抽取：四季荒芜日组、三月分忌与四废日；逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const HUANGWU = {
  春: ['巳', '酉', '丑'], 夏: ['申', '子', '辰'], 秋: ['亥', '卯', '未'], 冬: ['寅', '午', '戌'],
};
export const SI_FEI = { 春: '酉', 夏: '子', 秋: '卯', 冬: '午' };

export function huangwuOf(season) {
  const k = String(season || '').trim().charAt(0);
  return HUANGWU[k] ? { 季: k, 荒芜: HUANGWU[k], 四废: SI_FEI[k] } : null;
}
export const huangwu = { HUANGWU, SI_FEI, huangwuOf };
