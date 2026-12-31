/**
 * src/core/zhoubi/index.js —— 周髀算经勾股（《周髀算经》）
 *
 * 规则 ID：53-zhoubi-001（勾股弦与日高术）
 * 原句：《周髀算经》「以为句广三，股修四，径隅五……若求邪至日者，以日下为句，日高为股，
 *   句股各自乘，并而开方除之，得邪至日。」
 * 抽取：勾股弦关系与原文 3-4-5、6-8-10 例；以句(gou)、股(gu)求弦(弦)。
 * 证据档：B（原文直列勾三股四弦五与句股各自乘并而开方之术）
 */
export function gouguOf(gou, gu) {
  const a = Number(gou), b = Number(gu);
  if (!(a > 0 && b > 0)) return null;
  const c = Math.sqrt(a * a + b * b);
  return { 句: a, 股: b, 弦: c, 弦整: Math.abs(c - Math.round(c)) < 1e-9 ? Math.round(c) : null };
}
export const GOUGU_EXAMPLES = [
  { 句: 3, 股: 4, 弦: 5 },
  { 句: 6, 股: 8, 弦: 10 },
];
export const zhoubi = { gouguOf, GOUGU_EXAMPLES };
