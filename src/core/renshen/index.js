/**
 * src/core/renshen/index.js —— 人神所在（《玉匣記》）
 *
 * 规则 ID：31-renshen-001（日干/日支人神）
 * 原句：《玉匣記》人神所在日「甲日、乙日、丙日、丁日、戊日、己日、庚日、辛日、壬日、癸日：
 *   头、项、肩背、胸肋、腹、背、膝、脾、肾、足；子日、丑日、寅日、卯日、辰日、巳日、午日、未日、申日、酉日、戌日、亥日：
 *   目、耳、胸、足、腰、手、心腹、足、头、背、喉、项。」
 * 抽取：日干十神（人神所在）与日支十二神（人神所在）两张表，逐项照录；只作针灸避忌索引。
 * 证据档：B（原文两表直列；底本节录，逐日三十日表不全不收）
 */
export const RENSHEN_GAN = { 甲: '头', 乙: '项', 丙: '肩背', 丁: '胸肋', 戊: '腹', 己: '背', 庚: '膝', 辛: '脾', 壬: '肾', 癸: '足' };
export const RENSHEN_ZHI = { 子: '目', 丑: '耳', 寅: '胸', 卯: '足', 辰: '腰', 巳: '手', 午: '心腹', 未: '足', 申: '头', 酉: '背', 戌: '喉', 亥: '项' };

export function renshenOf(gan, zhi) {
  const g = RENSHEN_GAN[String(gan || '')];
  const z = RENSHEN_ZHI[String(zhi || '')];
  return g || z ? { 干: gan ? g : null, 支: zhi ? z : null } : null;
}
export const renshen = { RENSHEN_GAN, RENSHEN_ZHI, renshenOf };
