/**
 * src/core/huozhulin/index.js —— 火珠林卦身（《火珠林》）
 *
 * 规则 ID：11-huozhulin-001（卦身取法）
 * 原句：《火珠林》六亲根源「卦身当一亲……阳世则从子月起，阴世还当午月生，此即卦身也。」
 * 抽取：以世爻所在爻位起数——世爻属阳从子月起（初爻子、二爻丑、三爻寅、四爻卯、五爻辰、上爻巳）；
 *   世爻属阴从午月起（初爻午、二爻未、三爻申、四爻酉、五爻戌、上爻亥）。
 * 证据档：B（原文明言起例；六亲取用只作结构说明，不作断语）
 */
import { GUA64_NAMES, BAGUA } from '../common/hexagrams.js';
import { bagongOf } from '../jingfang-bagong/index.js';

const ZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
const NAME2KEY = Object.fromEntries(Object.entries(GUA64_NAMES).map(([k, v]) => [v, k]));

/** 卦名 → 六爻爻象（自下而上，1=阳，0=阴）；未收返回 null */
export function linesOf(gua) {
  const name = String(gua || '').trim();
  const key = NAME2KEY[name];
  if (!key) return null;
  const upper = key[0], lower = key[1];
  return [...BAGUA[lower].爻, ...BAGUA[upper].爻];
}

/**
 * 卦身：世爻位 1–6，世爻阴阳 → 地支。
 * @param {number} shiPos 世爻位（1=初爻 … 6=上爻）
 * @param {boolean} isYang 世爻是否阳爻
 */
export function guashenOf(shiPos, isYang) {
  const pos = Number(shiPos);
  if (!Number.isInteger(pos) || pos < 1 || pos > 6) return null;
  const start = isYang ? 0 : 6; // 子(0) / 午(6)
  return ZHI[(start + pos - 1) % 12];
}

/** 卦名 → { bagong, 世, 应, 世爻, 卦身 } */
export function guashenOfGua(gua) {
  const bg = bagongOf(gua);
  const lines = linesOf(gua);
  if (!bg || !lines) return null;
  const shiLine = lines[bg.世 - 1];
  return {
    gua: bg.gua, palace: bg.palace, generationName: bg.generationName,
    世: bg.世, 应: bg.应, 世爻: shiLine ? '阳' : '阴', 卦身: guashenOf(bg.世, shiLine === 1),
  };
}

export const huozhulin = { linesOf, guashenOf, guashenOfGua };
