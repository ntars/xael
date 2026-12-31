/**
 * src/core/liuzhuang-wuxing/index.js —— 柳庄五行所属（《柳庄相法》）
 *
 * 规则 ID：113-liuzhuang-wuxing-001（五行所属）
 * 原句：《柳庄相法》「五行乃金木水火土……左耳金星，右耳木星，额为火星，口为水星，鼻为土星。」
 * 抽取：面部五行所属，逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const LIUZHUANG_WUXING = { 左耳: '金', 右耳: '木', 额: '火', 口: '水', 鼻: '土' };
export function liuzhuangWuxingOf(part) {
  const s = String(part || '').trim();
  const k = Object.keys(LIUZHUANG_WUXING).find((x) => s === x || s.includes(x));
  return k ? { 部: k, 行: LIUZHUANG_WUXING[k] } : null;
}
export const liuzhuangWuxing = { LIUZHUANG_WUXING, liuzhuangWuxingOf };
