// 五格剖象（KX-02）：天格、人格、地格、外格、总格
//
// 记姓的笔画为 a（单姓）或 a1,a2（复姓），名的笔画为 b（单名）或 b1..bn：
//   天格 = 姓笔画之和 + 单姓补 1
//   人格 = 姓的末字 + 名的首字
//   地格 = 名笔画之和 + 单名补 1
//   总格 = 全部笔画之和
//   外格 = 总格 - 人格 + 单名补 1 + 单姓补 1
// 外格式可同时兼容四种姓名结构（单姓双名 b2+1、复姓单名 a1+1、单姓单名 2、复姓双名 a1+b2）。

import { shuli } from './shuli.js';

/**
 * @param {number[]} surnameStrokes 姓的逐字康熙笔画
 * @param {number[]} givenStrokes 名的逐字康熙笔画
 * @returns {object} 五格结果，每格附数理吉凶与五行
 */
export function computeWuge(surnameStrokes, givenStrokes) {
  const s = (surnameStrokes || []).filter((n) => Number.isFinite(n));
  const g = (givenStrokes || []).filter((n) => Number.isFinite(n));
  if (!s.length || !g.length) {
    throw new Error('姓和名都必须至少有一个字');
  }

  const singleSurname = s.length === 1;
  const singleGiven = g.length === 1;
  const sum = (arr) => arr.reduce((a, b) => a + b, 0);

  const tian = sum(s) + (singleSurname ? 1 : 0);
  const ren = s[s.length - 1] + g[0];
  const di = sum(g) + (singleGiven ? 1 : 0);
  const zong = sum(s) + sum(g);
  const wai = zong - ren + (singleGiven ? 1 : 0) + (singleSurname ? 1 : 0);

  return {
    tian: { value: tian, ...shuli(tian) },
    ren: { value: ren, ...shuli(ren) },
    di: { value: di, ...shuli(di) },
    wai: { value: wai, ...shuli(wai) },
    zong: { value: zong, ...shuli(zong) },
    layout: {
      surnameCount: s.length,
      givenCount: g.length,
      singleSurname,
      singleGiven,
    },
  };
}
