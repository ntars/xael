/**
 * src/core/sili/index.js —— 玉匣四离四绝（《玉匣記》）
 *
 * 规则 ID：65-sili-001（四离日 / 四绝日）
 * 原句：《玉匣記》「四离日：春分、秋分、夏至、冬至，俱前一日。四绝日：立春、立夏、立秋、立冬，俱前一日。
 *   忌行军、出行、上官、赴任、嫁娶、进人口、迁移。」
 * 抽取：八节气各前一日为四离/四绝；按公历日与节气日比对；只作条文索引。
 * 证据档：B（原文四离四绝直列）
 */
import { solarTermsTable } from '../calendar/solar-terms.js';
import { solarToJdn } from '../calendar/julian.js';

export const SI_LI = ['春分', '秋分', '夏至', '冬至'];
export const SI_JUE = ['立春', '立夏', '立秋', '立冬'];

export function siliOf(y, m, d) {
  const jdn = solarToJdn(y, m, d);
  const table = solarTermsTable(y);
  const hit = (names) => names.find((n) => {
    const t = table[n];
    return t && solarToJdn(y, t.m, t.d) === jdn + 1;
  });
  return { 四离: hit(SI_LI) || null, 四绝: hit(SI_JUE) || null };
}
export const sili = { SI_LI, SI_JUE, siliOf };
