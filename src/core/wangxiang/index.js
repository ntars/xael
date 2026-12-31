/**
 * src/core/wangxiang/index.js —— 玉匣用日旺相（《玉匣記》）
 *
 * 规则 ID：81-wangxiang-001（五行旺相休囚死）
 * 原句：《玉匣記》「用日法：日贵旺相得令，忌休囚无气……当令者旺，受生者相，克月令者死，受于克月令者囚，来生月者衰。」
 * 抽取：四季五行旺相休囚死；逐季照录；只作条文索引。
 * 证据档：B（原文以生克定旺相休囚死直列）
 */
export const WANGXIANG = {
  春: { 旺: '木', 相: '火', 休: '水', 囚: '金', 死: '土' },
  夏: { 旺: '火', 相: '土', 休: '木', 囚: '水', 死: '金' },
  秋: { 旺: '金', 相: '水', 休: '土', 囚: '火', 死: '木' },
  冬: { 旺: '水', 相: '木', 休: '金', 囚: '土', 死: '火' },
  四季: { 旺: '土', 相: '金', 休: '火', 囚: '木', 死: '水' },
};

export function wangxiangOf(season) {
  const k = String(season || '').trim().charAt(0);
  const key = k === '四' || k === '土' ? '四季' : k;
  return WANGXIANG[key] ? { 季: key, ...WANGXIANG[key] } : null;
}
export const wangxiang = { WANGXIANG, wangxiangOf };
