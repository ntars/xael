/**
 * src/core/tianshe/index.js —— 玉匣天赦母仓吉日（《玉匣記》）
 *
 * 规则 ID：78-tianshe-001（天赦吉日 / 母仓吉日）
 * 原句：《玉匣記》「天赦吉日：春戊寅，夏甲午，秋戊申，冬甲子。母仓吉日：春亥子，夏寅卯，秋辰戌丑未，冬申酉。土王用事后巳午日。」
 * 抽取：天赦四季干支、母仓四季地支与土王后巳午日，逐项照录；只作条文索引。
 * 证据档：B（原文天赦母仓直列）
 */
export const TIAN_SHE = { 春: '戊寅', 夏: '甲午', 秋: '戊申', 冬: '甲子' };
export const MU_CANG = { 春: ['亥', '子'], 夏: ['寅', '卯'], 秋: ['辰', '戌', '丑', '未'], 冬: ['申', '酉'] };
export const TU_WANG = ['巳', '午'];

export function tiansheOf(season) {
  const k = String(season || '').trim().charAt(0);
  return TIAN_SHE[k] ? { 季: k, 天赦: TIAN_SHE[k], 母仓: MU_CANG[k].join('、') } : null;
}
export const tianshe = { TIAN_SHE, MU_CANG, TU_WANG, tiansheOf };
