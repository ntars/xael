// 五行、数理五行与生克关系（KX-05）
//
// 数理五行是纯机械规则：取数理尾数
//   1、2 → 木   3、4 → 火   5、6 → 土   7、8 → 金   9、0 → 水
// 这条规则在姓名学里没有争议，不查表。

export const ELEMENTS = ['木', '火', '土', '金', '水'];

/** 相生：木生火、火生土、土生金、金生水、水生木 */
export const GENERATES = { 木: '火', 火: '土', 土: '金', 金: '水', 水: '木' };

/** 相克：木克土、土克水、水克火、火克金、金克木 */
export const OVERCOMES = { 木: '土', 土: '水', 水: '火', 火: '金', 金: '木' };

/**
 * 数理取五行。
 * @param {number} num
 * @returns {string} 木|火|土|金|水
 */
export function numericElement(num) {
  const tail = ((num % 10) + 10) % 10;
  if (tail === 1 || tail === 2) return '木';
  if (tail === 3 || tail === 4) return '火';
  if (tail === 5 || tail === 6) return '土';
  if (tail === 7 || tail === 8) return '金';
  return '水';
}

/**
 * 判断两个五行之间的关系。
 * @returns {"比和"|"相生"|"受生"|"相克"|"受克"}
 */
export function relation(a, b) {
  if (a === b) return '比和';
  if (GENERATES[a] === b) return '相生';
  if (GENERATES[b] === a) return '受生';
  if (OVERCOMES[a] === b) return '相克';
  return '受克';
}

/** 关系的吉凶权重，用于给三才打分 */
export const RELATION_SCORE = {
  比和: 1,
  相生: 2,
  受生: 1,
  相克: -2,
  受克: -1,
};
