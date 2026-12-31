/**
 * src/core/cangku/index.js —— 玉匣造仓库吉日（《玉匣記》）
 *
 * 规则 ID：123-cangku-001（造仓库吉日 / 修仓库吉日）
 * 原句：《玉匣記》「造仓库吉日：春季己巳、丁巳、丁未；夏季己巳、甲午；秋季乙亥、壬午；冬季辛未、庚寅、壬辰、乙未、乙亥、丙辰。附修仓库吉日：甲子、乙丑、丙寅、丁卯、壬午、甲午、乙未。」
 * 抽取：四季造仓库日与修仓库日逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const CANGKU = {
  春: ['己巳', '丁巳', '丁未'], 夏: ['己巳', '甲午'], 秋: ['乙亥', '壬午'],
  冬: ['辛未', '庚寅', '壬辰', '乙未', '乙亥', '丙辰'],
};
export const XIUCANG = ['甲子', '乙丑', '丙寅', '丁卯', '壬午', '甲午', '乙未'];
export function cangkuOf(season) {
  const k = String(season || '').trim().charAt(0);
  return CANGKU[k] ? { 季: k, 造仓: CANGKU[k] } : null;
}
export const cangku = { CANGKU, XIUCANG, cangkuOf };
