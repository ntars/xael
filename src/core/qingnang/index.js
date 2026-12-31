/**
 * src/core/qingnang/index.js —— 青囊奥语玄空九星（《青囊奥语》）
 *
 * 规则 ID：21-qingnang-001（四组山向配九星）
 * 原句：《青囊奥语》「坤壬乙，巨门从头出；艮丙心，位位是破星；巽辰亥，尽是武曲位；甲癸申，贪狼一路行。」
 * 抽取：坤、壬、乙 → 巨门；艮、丙、心 → 破军；巽、辰、亥 → 武曲；甲、癸、申 → 贪狼。
 *   底本「心」字照录不改，不作改写。
 * 证据档：B（原文四句直列；只作山向归类，不作现实吉凶建议）
 */
export const QINGNANG = {
  巨门: ['坤', '壬', '乙'],
  破军: ['艮', '丙', '心'],
  武曲: ['巽', '辰', '亥'],
  贪狼: ['甲', '癸', '申'],
};

export function qingnangOf(shan) {
  const s = String(shan || '').trim();
  for (const [star, list] of Object.entries(QINGNANG)) {
    if (list.includes(s)) return { shan: s, star };
  }
  return null;
}
export const qingnang = { QINGNANG, qingnangOf };
