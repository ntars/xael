/**
 * src/core/zhaifa-fangwei/index.js —— 宅法举隅方位（《宅法举隅》）
 *
 * 规则 ID：34-zhaifafangwei-001（二十四山分隶八卦、洛书九星）
 * 原句：《宅法举隅》方位「二十四山，分隶八卦，每一卦统管三山：壬子癸为坎属水，丑艮寅为艮属土，
 *   甲卯乙为震，辰巽巳为巽，均属木，丙午丁为离属火，未坤申为坤，庚酉辛为兑属金，戌乾亥为乾属金……
 *   坎一白水，坤二黑土，震三碧木，巽四绿木，中五黄土，乾六白金，兑七赤金，艮八白土，离九紫火。」
 * 抽取：二十四山 → 八宫（每宫三山）；洛书九星 → 宫位、五行。
 * 证据档：B（原文直列二十四山分隶与九星五行）
 */
export const SHAN_GUA = {
  坎: ['壬', '子', '癸'], 艮: ['丑', '艮', '寅'], 震: ['甲', '卯', '乙'], 巽: ['辰', '巽', '巳'],
  离: ['丙', '午', '丁'], 坤: ['未', '坤', '申'], 兑: ['庚', '酉', '辛'], 乾: ['戌', '乾', '亥'],
};
export const GUA_STAR = {
  坎: { 星: '一白', 五行: '水' }, 坤: { 星: '二黑', 五行: '土' }, 震: { 星: '三碧', 五行: '木' },
  巽: { 星: '四绿', 五行: '木' }, 中: { 星: '五黄', 五行: '土' }, 乾: { 星: '六白', 五行: '金' },
  兑: { 星: '七赤', 五行: '金' }, 艮: { 星: '八白', 五行: '土' }, 离: { 星: '九紫', 五行: '火' },
};

export function fangweiOf(shan) {
  const s = String(shan || '').trim();
  for (const [gua, list] of Object.entries(SHAN_GUA)) if (list.includes(s)) return { 山: s, 卦: gua, ...GUA_STAR[gua] };
  if (GUA_STAR[s]) return { 卦: s, ...GUA_STAR[s] };
  return null;
}
export const zhaifaFangwei = { SHAN_GUA, GUA_STAR, fangweiOf };
