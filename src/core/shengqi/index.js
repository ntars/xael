/**
 * src/core/shengqi/index.js —— 玉照生气（《玉照定真经》）
 *
 * 规则 ID：51-shengqi-001（三合生气）
 * 原句：《玉照定真经》注「生气三合生方者为生气：亥卯未人在亥，申子辰人在申，巳酉丑人在巳，寅午戌人在寅，须要日时也。」
 * 抽取：三合局 → 生气方（亥卯未→亥、申子辰→申、巳酉丑→巳、寅午戌→寅）；只作归类索引。
 * 证据档：B（原注直列四组三合生气）
 */
export const SHENGQI = {
  亥: '亥', 卯: '亥', 未: '亥',
  申: '申', 子: '申', 辰: '申',
  巳: '巳', 酉: '巳', 丑: '巳',
  寅: '寅', 午: '寅', 戌: '寅',
};
export function shengqiOf(zhi) {
  const z = String(zhi || '').trim().charAt(0);
  return SHENGQI[z] ? { 支: z, 生气: SHENGQI[z] } : null;
}
export const shengqi = { SHENGQI, shengqiOf };
