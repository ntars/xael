/**
 * src/core/tianyu/index.js —— 天玉经三卦（《天玉经》）
 *
 * 规则 ID：19-tianyu-001（二十四龙分三卦）
 * 原句：《天玉经》「以二十四龙分为三卦，江东一卦，江西一卦……自寅至丙止，为江东一卦……
 *   江西八龙，申庚酉辛戌乾亥壬为第二卦……江南午丁未坤、江北子癸丑艮八神共为一卦。」
 * 抽取：二十四山龙位分三卦——江东：寅甲卯乙辰巽巳丙；江西：申庚酉辛戌乾亥壬；
 *   南北：午丁未坤子癸丑艮。三卦各收贪巨武三吉砂水。
 * 证据档：B（原文直列三卦二十四龙；只作龙位归类，不作现实吉凶建议）
 */
export const SAN_GUA = {
  江东: ['寅', '甲', '卯', '乙', '辰', '巽', '巳', '丙'],
  江西: ['申', '庚', '酉', '辛', '戌', '乾', '亥', '壬'],
  南北: ['午', '丁', '未', '坤', '子', '癸', '丑', '艮'],
};

/** 山龙 → 所属卦（江东/江西/南北）；未收返回 null */
export function tianyuOf(shan) {
  const s = String(shan || '').trim();
  for (const [gua, list] of Object.entries(SAN_GUA)) {
    if (list.includes(s)) return { shan: s, gua, list };
  }
  return null;
}

export const tianyu = { SAN_GUA, tianyuOf };
