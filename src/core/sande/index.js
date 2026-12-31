/**
 * src/core/sande/index.js —— 玉匣三德相合（《玉匣記》）
 *
 * 规则 ID：86-sande-001（三德相合）
 * 原句：《玉匣記》「甲与己合，乙逢庚，丙辛丁壬戊癸同，三德遇合为吉日，修造动土解诸凶。」
 * 抽取：十干五合（甲己、乙庚、丙辛、丁壬、戊癸），逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const SANDE = [['甲', '己'], ['乙', '庚'], ['丙', '辛'], ['丁', '壬'], ['戊', '癸']];
export function sandeOf(gan) {
  const g = String(gan || '').trim().charAt(0);
  const pair = SANDE.find((p) => p.includes(g));
  return pair ? { 干: g, 合: pair.filter((x) => x !== g)[0], 对: pair } : null;
}
export const sande = { SANDE, sandeOf };
