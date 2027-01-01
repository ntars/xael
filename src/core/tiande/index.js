/**
 * src/core/tiande/index.js —— 玉照天德（《玉照定真经》）
 *
 * 规则 ID：38-tiande-001（十二月天德）
 * 原句：《玉照定真经》注「天德者，正丁、二坤、三壬、四辛、五乾、六甲、七癸、八艮、九丙、十乙、十一巽、十二庚；
 *   天德合者，与本命命干合或支合。」
 * 抽取：农历正月起至十二月，逐月天德（干或四维）；天德合按原注：天德为干取五合干，为支取六合支。
 * 参证：《星学大成》论天德贵人歌与玉照表 11/12 同（底本「八寅」与「八艮」异文，照录不并入）。
 * 证据档：B（原文十二月天德直列；四维之合原注未逐月明列，不强补）
 */
export const TIANDE_MONTH = {
  1: '丁', 2: '坤', 3: '壬', 4: '辛', 5: '乾', 6: '甲',
  7: '癸', 8: '艮', 9: '丙', 10: '乙', 11: '巽', 12: '庚',
};
const GAN_HE = { 甲: '己', 己: '甲', 乙: '庚', 庚: '乙', 丙: '辛', 辛: '丙', 丁: '壬', 壬: '丁', 戊: '癸', 癸: '戊' };
const ZHI_HE = { 子: '丑', 丑: '子', 寅: '亥', 亥: '寅', 卯: '戌', 戌: '卯', 辰: '酉', 酉: '辰', 巳: '申', 申: '巳', 午: '未', 未: '午' };

export function tiandeOfMonth(month) {
  const m = Number(month);
  const de = TIANDE_MONTH[m];
  if (!de) return null;
  const he = GAN_HE[de] || ZHI_HE[de] || null;
  return { month: m, de, he, heNote: he ? (GAN_HE[de] ? '取五合干' : '取六合支') : '四维之合，原注未逐月明列' };
}
export const tiande = { TIANDE_MONTH, tiandeOfMonth };
