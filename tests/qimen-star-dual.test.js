/**
 * tests/qimen-star-dual.test.js —— 第二十一辑：
 * 排奇门/解奇门格局出料并列显示九星旺相两说（宝鉴表 vs 法窍表），不合并、不改现行判定。
 */

import { starSeasonOf, qifaStarSeasonOf, starVerdictOf, starDualSeasonOf, STAR_SEASON_SPEC } from '../src/core/mystic-gates/star-states.js';
import { mysticGatesHourChart } from '../src/core/mystic-gates/hour-chart.js';
import { mysticGatesPatternsOf } from '../src/core/mystic-gates/patterns.js';
import { mysticGatesHourText, mysticGatesPatternsText } from '../src/core/features/render/mystic-gates.js';

let pass = 0, fail = 0;
function eq(actual, expected, label) {
  const a = typeof actual === 'object' ? JSON.stringify(actual) : actual;
  const e = typeof expected === 'object' ? JSON.stringify(expected) : expected;
  if (a === e) pass += 1; else { fail += 1; console.error(`✗ ${label}: 期望 ${e}，实际 ${a}`); }
}
function ok(cond, label) { if (cond) pass += 1; else { fail += 1; console.error(`✗ ${label}`); } }

const ent = { date: { year: 2024, month: 1, day: 1 }, time: { hour: 1 } };

/* ---------- 1. 两说并列 helper 与出处口径 ---------- */
{
  const d = starDualSeasonOf('天蓬', '子');
  eq([d.宝鉴.气, d.法窍.气], ['相', '旺'], 'starDualSeasonOf：天蓬子月 宝鉴相/法窍旺');
  ok(STAR_SEASON_SPEC.宝鉴.书.includes('奇门宝鉴') && STAR_SEASON_SPEC.法窍.书.includes('奇门法窍'), 'STAR_SEASON_SPEC：两说出处齐备');
  ok(STAR_SEASON_SPEC.宝鉴.口径.includes('我生之月为旺') && STAR_SEASON_SPEC.法窍.口径.includes('同行旺'), 'STAR_SEASON_SPEC：两说口径分别为我生旺/同行旺');
  eq([starSeasonOf('水', '子').气, qifaStarSeasonOf('天蓬', '子').气], ['相', '旺'], '现行 starSeasonOf 仍依宝鉴（不因并列显示而改判定）');
  eq(starVerdictOf('天柱', '子').判, '忧', '现行 starVerdictOf 仍依宝鉴（天柱金小凶，子月旺→忧，不改）');
}

/* ---------- 2. 排奇门出料并列显示 ---------- */
{
  const h = mysticGatesHourChart({ y: 2024, m: 1, d: 1, h: 1 });
  eq(h.九星气应.月令, '子', '排奇门：2024-01-01 1时 月令子');
  const out = mysticGatesHourText(ent).text;
  ok(out.includes('九星旺相两说并列（子月）'), '排奇门出料：含九星旺相两说并列（子月）');
  ok(out.includes('天蓬 宝鉴「相」／法窍「旺」'), '排奇门出料：天蓬子月 宝鉴相/法窍旺 并列');
  ok(out.includes('天柱 宝鉴「旺」／法窍「相」') && out.includes('天心 宝鉴「旺」／法窍「相」'), '排奇门出料：天柱/天心 宝鉴旺/法窍相 并列');
  ok(out.includes('宝鉴依《奇门宝鉴·释气应》') && out.includes('法窍依《奇门法窍·烟波钓叟赋注释》'), '排奇门出料：两说出处可点回');
  ok(out.includes('两说并存不合并') && out.includes('判定仍依宝鉴'), '排奇门出料：注明不合并、判定仍依宝鉴');
}

/* ---------- 3. 解奇门格局出料并列显示 ---------- */
{
  const p = mysticGatesPatternsOf({ y: 2024, m: 1, d: 1, h: 1 });
  eq(p.九星气应 && p.九星气应.月令, '子', '解奇门格局：返回 九星气应（月令子）');
  const out = mysticGatesPatternsText(ent).text;
  ok(out.includes('九星旺相两说并列（子月）'), '解奇门格局出料：含九星旺相两说并列（子月）');
  ok(out.includes('天蓬 宝鉴「相」／法窍「旺」') && out.includes('天柱 宝鉴「旺」／法窍「相」'), '解奇门格局出料：天蓬/天柱 两说并列');
  ok(out.includes('宝鉴依《奇门宝鉴·释气应》') && out.includes('法窍依《奇门法窍·烟波钓叟赋注释》') && out.includes('两说并存不合并'), '解奇门格局出料：出处口径与不合并声明');
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('qimen-star-dual.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
