/**
 * src/core/lushen/index.js —— 三命禄神（《三命通会》）
 *
 * 规则 ID：105-lushen-001（禄神）
 * 原句：《三命通会》论禄：「甲禄在寅，乙禄在卯，丙戊禄在巳，丁己禄在午，庚禄在申，辛禄在酉，壬禄在亥，癸禄在子。」
 * 抽取：十干禄支，逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const LUSHEN = { 甲: '寅', 乙: '卯', 丙: '巳', 戊: '巳', 丁: '午', 己: '午', 庚: '申', 辛: '酉', 壬: '亥', 癸: '子' };
export function lushenOf(gan) {
  const g = String(gan || '').trim().charAt(0);
  return LUSHEN[g] ? { 干: g, 禄: LUSHEN[g] } : null;
}
export const lushen = { LUSHEN, lushenOf };
