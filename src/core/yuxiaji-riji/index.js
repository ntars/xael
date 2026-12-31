/**
 * src/core/yuxiaji-riji/index.js —— 玉匣日忌（《玉匣記》）
 *
 * 规则 ID：37-yuxiaji-riji-001（火星日 / 长短星日 / 九土鬼日 / 上朔日）
 * 原句：《玉匣記》「火星日：正四七十乙丑甲戌癸未壬辰辛丑庚戌己未；二五八十一甲子癸酉壬午辛卯庚子己酉戊午；三六九十二壬申辛巳庚寅己亥戊申丁巳。」
 *   「长短星日：正月七、二十七；二月四、十九……十二月九、二十五。」
 *   「九土鬼日：乙酉、癸巳、甲午、辛丑、壬寅、己酉、庚戌、丁巳、戊午。」
 *   「上朔日：甲年癸亥，乙年己巳，丙年乙亥，丁年辛巳，戊年丁亥，己年癸巳，庚年己亥，辛年乙巳，壬年辛亥，癸年丁巳。」
 * 抽取：四张日忌表，按农历月、日干支、日序与年干核对；只作条文索引。
 * 证据档：B（原文四表直列）
 */
export const HUOXING = {
  孟: ['乙丑', '甲戌', '癸未', '壬辰', '辛丑', '庚戌', '己未'],
  仲: ['甲子', '癸酉', '壬午', '辛卯', '庚子', '己酉', '戊午'],
  季: ['壬申', '辛巳', '庚寅', '己亥', '戊申', '丁巳'],
};
export const CHANGDUAN = {
  1: [7, 27], 2: [4, 19], 3: [1, 16], 4: [9, 25], 5: [15, 25], 6: [10, 20],
  7: [8, 22], 8: [2, 5, 18, 19], 9: [3, 4, 16, 17], 10: [1, 14], 11: [12, 22], 12: [9, 25],
};
export const JIUTUGUI = ['乙酉', '癸巳', '甲午', '辛丑', '壬寅', '己酉', '庚戌', '丁巳', '戊午'];
export const SHANGSHUO = {
  甲: '癸亥', 乙: '己巳', 丙: '乙亥', 丁: '辛巳', 戊: '丁亥',
  己: '癸巳', 庚: '己亥', 辛: '乙巳', 壬: '辛亥', 癸: '丁巳',
};

export function yuxiajiRijiOf(lunarMonth, lunarDay, dayGz, yearGan) {
  const m = Number(lunarMonth), d = Number(lunarDay);
  const cat = m % 3 === 1 ? '孟' : m % 3 === 2 ? '仲' : '季';
  const huoxing = m >= 1 && m <= 12 ? HUOXING[cat].includes(dayGz) : false;
  const changduan = m >= 1 && m <= 12 ? (CHANGDUAN[m] || []).includes(d) : false;
  const jiutugui = JIUTUGUI.includes(dayGz);
  const shangshuo = SHANGSHUO[yearGan] === dayGz;
  return { 月令: cat, 火星日: huoxing, 长短星日: changduan, 九土鬼日: jiutugui, 上朔日: shangshuo };
}
export const yuxiajiRiji = { HUOXING, CHANGDUAN, JIUTUGUI, SHANGSHUO, yuxiajiRijiOf };
