/**
 * src/core/miemo/index.js —— 玉匣灭没日（《玉匣記》）
 *
 * 规则 ID：70-miemo-001（四季灭没宿）
 * 原句：《玉匣記》「灭没日：春，氐；夏，亢；秋，奎；冬，危。」
 * 抽取：四季所值二十八宿（春氐、夏亢、秋奎、冬危），逐季照录；只作条文索引。
 * 证据档：B（原文四季灭没直列）
 */
export const MIEMO = { 春: '氐', 夏: '亢', 秋: '奎', 冬: '危' };
export function miemoOf(season) {
  const k = String(season || '').trim().charAt(0);
  return MIEMO[k] ? { 季: k, 宿: MIEMO[k] } : null;
}
export const miemo = { MIEMO, miemoOf };
