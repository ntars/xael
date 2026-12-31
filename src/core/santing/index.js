/**
 * src/core/santing/index.js —— 神相三停（《神相全编》）
 *
 * 规则 ID：100-santing-001（面部三停）
 * 原句：《神相全编》「三停者，额门、准头、地角，此面部三停也，又为三财，又为三主，又名三表，俱要平等。」
 * 抽取：上停额门、中停准头、下停地角，逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const SANTING = { 上停: '额门', 中停: '准头', 下停: '地角' };
export function santingOf(part) {
  const s = String(part || '').trim();
  const k = Object.keys(SANTING).find((x) => s === x || s.includes(x));
  return k ? { 停: k, 部: SANTING[k] } : null;
}
export const santing = { SANTING, santingOf };
