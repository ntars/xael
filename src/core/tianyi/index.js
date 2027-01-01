/**
 * src/core/tianyi/index.js —— 三命通会天乙贵人（《三命通会》）
 *
 * 规则 ID：77-tianyi-001（天乙贵人）
 * 原句：《三命通会》「甲戊庚牛羊，乙己鼠猴乡，丙丁猪鸡位，壬癸兔蛇藏，六辛逢马虎，此是贵人方。」
 * 参证：《星学大成》论玉堂昼贵人诗/夜贵人诗 10/10 与 TIANYI 二支同表（底本「乙己防」「穴辛」OCR 讹字仅解析兼容）。
 * 抽取：日干/年干查天乙贵人二支；逐干照录；只作条文索引。
 * 证据档：B（原文天乙贵人诗直列）
 */
export const TIANYI = {
  甲: ['丑', '未'], 戊: ['丑', '未'], 庚: ['丑', '未'],
  乙: ['子', '申'], 己: ['子', '申'],
  丙: ['亥', '酉'], 丁: ['亥', '酉'],
  壬: ['卯', '巳'], 癸: ['卯', '巳'],
  辛: ['午', '寅'],
};
export function tianyiOf(gan) {
  const g = String(gan || '').trim().charAt(0);
  return TIANYI[g] ? { 干: g, 贵人: TIANYI[g] } : null;
}
export const tianyi = { TIANYI, tianyiOf };
