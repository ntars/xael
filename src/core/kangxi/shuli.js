// 81 数理判定（KX-04）

import { AUSPICIOUS, HALF_AUSPICIOUS } from './data/shuli81.js';
import { numericElement } from './wuxing.js';

/**
 * 判定一个数理的吉凶与五行。
 * 超过 81 的数，姓名学惯例是减 80 再判。
 * @param {number} num
 * @returns {{num:number, normalized:number, level:"吉"|"半吉"|"凶", element:string}}
 */
export function shuli(num) {
  let n = num;
  while (n > 81) n -= 80;
  if (n < 1) n = 1;
  const level = AUSPICIOUS.has(n) ? '吉' : HALF_AUSPICIOUS.has(n) ? '半吉' : '凶';
  return { num, normalized: n, level, element: numericElement(n) };
}
