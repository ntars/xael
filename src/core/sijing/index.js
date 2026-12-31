/**
 * src/core/sijing/index.js —— 青囊序四经五行（《青囊序》）
 *
 * 规则 ID：40-sijing-001（四经五行）
 * 原句：《青囊序》「外篇专言四经五行，其以子寅辰乾丙乙为金，午申戌坤壬辛为木，
 *   卯巳丑庚艮丁为水，酉亥未巽甲癸为火，又谓之天空卦。」
 * 抽取：二十四山分四经五行：子寅辰乾丙乙为金，午申戌坤壬辛为木，
 *   卯巳丑庚艮丁为水，酉亥未巽甲癸为火。
 * 证据档：B（原文四经五行直列；只作山向归类，不作现实吉凶建议）
 */
export const SIJING = {
  金: ['子', '寅', '辰', '乾', '丙', '乙'],
  木: ['午', '申', '戌', '坤', '壬', '辛'],
  水: ['卯', '巳', '丑', '庚', '艮', '丁'],
  火: ['酉', '亥', '未', '巽', '甲', '癸'],
};

export function sijingOf(shan) {
  const s = String(shan || '').trim();
  for (const [wx, list] of Object.entries(SIJING)) if (list.includes(s)) return { 山: s, 五行: wx };
  return null;
}
export const sijing = { SIJING, sijingOf };
