/**
 * src/core/sanyuanlong/index.js —— 地理古镜歌三元龙（《地理古镜歌》）
 *
 * 规则 ID：35-sanyuanlong-001（十二支三元）
 * 原句：《地理古镜歌》辨二十四山逐字用度之义「子午卯酉天元存……辰戌丑未地元观……寅申巳亥人元名。」
 * 抽取：十二支分三元——子午卯酉为天元，辰戌丑未为地元，寅申巳亥为人元；原文此节只列十二支。
 * 证据档：B（原文三句直列；只作十二支归类，不补八干四维）
 */
export const SANYUAN_LONG = {
  天元: ['子', '午', '卯', '酉'],
  地元: ['辰', '戌', '丑', '未'],
  人元: ['寅', '申', '巳', '亥'],
};
export function sanyuanLongOf(zhi) {
  const z = String(zhi || '').trim();
  for (const [k, list] of Object.entries(SANYUAN_LONG)) if (list.includes(z)) return { 支: z, 元: k };
  return null;
}
export const sanyuanlong = { SANYUAN_LONG, sanyuanLongOf };
