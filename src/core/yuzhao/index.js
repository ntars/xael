/**
 * src/core/yuzhao/index.js —— 玉照四阳阴覆（《玉照定真经》）
 *
 * 规则 ID：44-yuzhao-001（四阳俱立 / 阴覆全逢）
 * 原句：《玉照定真经》「四阳俱立，定知难有阴尊；阴覆全逢，不见阳尊老寿。」
 *   注：「阳干者甲丙戊庚壬，阴干者乙丁己辛癸。若胎月日时中带阳干盛阴干孤见者，定母不寿；
 *   若四柱中阴盛阳衰者，定阳父不寿。」
 * 抽取：四柱天干阴阳计数——四阳（四阳俱立）、四阴（阴覆全逢）、阳多阴少、阴多阳少、阴阳各半。
 * 证据档：B（原文与注直列；四柱取胎月日时/四柱干，按原注阴阳干计数）
 */
export const YANG_GAN = ['甲', '丙', '戊', '庚', '壬'];
export const YIN_GAN = ['乙', '丁', '己', '辛', '癸'];

export function yinyangOf(stems) {
  const list = Array.isArray(stems) ? stems : Array.from(String(stems || '')).filter((c) => YANG_GAN.includes(c) || YIN_GAN.includes(c));
  if (!list.length) return null;
  const yang = list.filter((s) => YANG_GAN.includes(s)).length;
  const yin = list.filter((s) => YIN_GAN.includes(s)).length;
  let 格 = '阴阳各半';
  if (yang === 4) 格 = '四阳俱立';
  else if (yin === 4) 格 = '阴覆全逢';
  else if (yang > yin) 格 = '阳多阴少';
  else if (yin > yang) 格 = '阴多阳少';
  return { 干: list.join(''), 阳: yang, 阴: yin, 格 };
}
export const yuzhao = { YANG_GAN, YIN_GAN, yinyangOf };
