/**
 * src/core/guchen/index.js —— 三命孤辰寡宿（《三命通会》）
 *
 * 规则 ID：93-guchen-001（孤辰寡宿）
 * 原句：《三命通会》论孤辰寡宿：亥子丑人孤辰寅、寡宿戌；寅卯辰人孤辰巳、寡宿丑；巳午未人孤辰申、寡宿辰；申酉戌人孤辰亥、寡宿未。
 * 抽取：年支三会组 → 孤辰、寡宿；逐组照录；只作条文索引。
 * 证据档：B（原文孤辰寡宿直列）
 */
export const GUCHEN = {
  亥子丑: { 孤辰: '寅', 寡宿: '戌' },
  寅卯辰: { 孤辰: '巳', 寡宿: '丑' },
  巳午未: { 孤辰: '申', 寡宿: '辰' },
  申酉戌: { 孤辰: '亥', 寡宿: '未' },
};
const GROUP = { 亥: '亥子丑', 子: '亥子丑', 丑: '亥子丑', 寅: '寅卯辰', 卯: '寅卯辰', 辰: '寅卯辰', 巳: '巳午未', 午: '巳午未', 未: '巳午未', 申: '申酉戌', 酉: '申酉戌', 戌: '申酉戌' };

export function guchenOf(zhi) {
  const z = String(zhi || '').trim().charAt(0);
  const g = GROUP[z];
  return g ? { 支: z, 组: g, ...GUCHEN[g] } : null;
}
export const guchen = { GUCHEN, guchenOf };
