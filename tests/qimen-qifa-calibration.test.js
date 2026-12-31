/**
 * tests/qimen-qifa-calibration.test.js —— 第十五辑：以《奇门法窍》论年/月/日/时奇法核校年家/月家/日家/时家
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { mysticGatesHourChart } from '../src/core/mystic-gates/hour-chart.js';
import { mysticGatesDayChart } from '../src/core/mystic-gates/day-chart.js';
import { mysticGatesYearChart, mysticGatesMonthChart } from '../src/core/mystic-gates/year-month-chart.js';
import { FEATURES } from '../src/core/features/registry.js';
import { mysticGatesHourText, mysticGatesDayText, mysticGatesYearMonthText } from '../src/core/features/render/mystic-gates.js';

let pass = 0, fail = 0;
function eq(actual, expected, label) {
  const a = typeof actual === 'object' ? JSON.stringify(actual) : actual;
  const e = typeof expected === 'object' ? JSON.stringify(expected) : expected;
  if (a === e) pass += 1; else { fail += 1; console.error(`✗ ${label}: 期望 ${e}，实际 ${a}`); }
}
function ok(cond, label) { if (cond) pass += 1; else { fail += 1; console.error(`✗ ${label}`); } }

const DIR = new URL('../refs-texts/', import.meta.url);
const dir = fileURLToPath(DIR);
const files = readdirSync(dir);
const qmFile = files.find((x) => x.startsWith('《奇门法窍》-'));
const qmRaw = readFileSync(join(dir, qmFile), 'utf8');
const hi = qmRaw.indexOf('\n---');
const qmBody = qmRaw.slice(qmRaw.indexOf('\n', hi + 1) + 1);
const qmHan = qmBody.replace(/[^\u3400-\u4dbf\u4e00-\u9fff]/g, '');
const SOURCES = JSON.parse(readFileSync(new URL('../SOURCES.json', import.meta.url), 'utf8'));
const ent = { date: { year: 2024, month: 12, day: 25 }, time: { hour: 23 } };

/* ---------- 1. 时家：《奇门法窍·论时奇法》阳一局/阴九局六甲旬 12 例 ---------- */
{
  ok(qmHan.includes('以甲己为符头五日一换元') && qmHan.includes('甲子在坎蓬星为直符休门为直使'), '论时奇法：符头换元/阳一局甲子旬原文在库');
  ok(['甲戌在坤芮星为直符死门为直使', '甲申在震冲星为直符伤门为直使', '甲午在巽辅星为直符杜门为直使', '甲辰在中午禽星为直符寄宫之门为直使', '甲寅在乾心星为直符开门为直使'].every((x) => qmHan.includes(x)), '论时奇法：阳一局六甲旬原文 6/6 在库');
  ok(['甲子在离英星为直符景门为直使', '甲戌在艮任星为直符生门为直使', '甲申在兑柱星为直符惊门为直使', '甲午在乾心星为直符开门为直使', '甲辰在中五禽星为直符寄宫之门为直使', '甲寅在巽辅星为直符杜门为直使'].every((x) => qmHan.includes(x)), '论时奇法：阴九局六甲旬原文 6/6 在库');
  const yang1 = [[2024, 12, 25, 23], [2024, 12, 26, 19], [2024, 12, 27, 15], [2024, 12, 28, 11], [2024, 12, 29, 7], [2024, 12, 30, 3]]
    .map(([y, m, d, h]) => mysticGatesHourChart({ y, m, d, h })).map((r) => r.值符 + '/' + r.值使);
  eq(yang1, ['天蓬/休门', '天芮/死门', '天冲/伤门', '天辅/杜门', '天芮/死门', '天心/开门'], '论时奇法：阳一局六甲旬 值符/值使 6/6 对拍（甲辰中五取天芮寄禽、死门寄宫）');
  const yin9 = [[2024, 6, 28, 23], [2024, 6, 29, 19], [2024, 6, 30, 15], [2024, 7, 1, 11], [2024, 7, 2, 7], [2024, 7, 3, 3]]
    .map(([y, m, d, h]) => mysticGatesHourChart({ y, m, d, h })).map((r) => r.值符 + '/' + r.值使);
  eq(yin9, ['天英/景门', '天任/生门', '天柱/惊门', '天心/开门', '天芮/死门', '天辅/杜门'], '论时奇法：阴九局六甲旬 值符/值使 6/6 对拍（甲辰中五取天芮寄禽、死门寄宫）');
  const chen = mysticGatesHourChart({ y: 2024, m: 12, d: 29, h: 7 });
  ok(chen.cells.some((x) => String(x.星).includes('天芮(禽)')) && chen.值使 === '死门', '论时奇法：甲辰旬中五禽星寄天芮、值使死门（寄宫之门）');
  const fH = FEATURES.find((x) => x.key === 'mystic-gates-hour');
  ok(fH && fH.source.includes('《奇门法窍·论时奇法》'), '排奇门注册表出处含《奇门法窍·论时奇法》');
  const outH = mysticGatesHourText(ent).text;
  ok(outH.includes('奇门法窍·论时奇法') && outH.includes('12 旬逐条对拍相符'), '排奇门出料带论时奇法 12 旬对拍');
}

/* ---------- 2. 年家月家：《奇门法窍·论年奇法/论月奇法》三元 1/4/7 阴遁同 + 异说 ---------- */
{
  ok(qmHan.includes('上元甲子起坎一') && qmHan.includes('中元甲子起巽四宫') && qmHan.includes('下元甲子起兑七'), '论年奇法：三元上元坎一/中元巽四/下元兑七原文在库');
  ok(qmHan.includes('以直符加行年始知天上三奇以直使加行年始知有开休生三吉门'), '论年奇法：值符/值使加行年原文在库');
  ok(qmHan.includes('月奇门先认定行年以分上中下三元也') && qmHan.includes('四孟子午卯酉即为上元') && qmHan.includes('中元四局起巽宫') && qmHan.includes('下元七局起兑宫'), '论月奇法：行年定元与上元一局/中元四局/下元七局原文在库');
  const years = [1864, 1924, 1984].map((y) => { const r = mysticGatesYearChart({ y }); return [r.年干支, r.元, r.局, r.遁, [1, 2, 3, 4, 5, 6, 7, 8, 9].map((p) => r.地盘[p]).join('')]; });
  eq(years, [
    ['甲子', '上元', '1局', '阴遁', '戊乙丙丁癸壬辛庚己'],
    ['甲子', '中元', '4局', '阴遁', '辛庚己戊乙丙丁癸壬'],
    ['甲子', '下元', '7局', '阴遁', '丁癸壬辛庚己戊乙丙'],
  ], '论年奇法：1864/1924/1984 三元 1/4/7 阴遁与地盘 27/27 对拍全符');
  const months = [];
  for (let m = 1; m <= 12; m += 1) months.push(mysticGatesMonthChart({ y: 2024, m, d: 15 }));
  eq(months.filter((r) => r.遁 !== '阴遁' || ![1, 4, 7].includes(r.局数)).length, 0, '论月奇法：2024 十二月家一律阴遁、局数只取 1/4/7（12/12）');
  const fY = FEATURES.find((x) => x.key === 'mystic-gates-year-month');
  ok(fY && fY.source.includes('《奇门法窍·论年奇法》') && fY.source.includes('《奇门法窍·论月奇法》'), '排年家月家注册表出处含论年奇法/论月奇法');
  const outY = mysticGatesYearMonthText(ent, '排年家月家 2024年12月').text;
  ok(outY.includes('奇门法窍·论年奇法') && outY.includes('异说并存不合并') && outY.includes('以直符加行年'), '排年家月家出料带论年奇法/论月奇法参证与异说声明');
}

/* ---------- 3. 日家：《奇门法窍·论日奇法》庚子/丁卯二例 + 八门/定元异说 ---------- */
{
  ok(qmHan.includes('日奇以四十节气为准以三元符头为定局'), '论日奇法：节气符头定局原文在库');
  ok(qmHan.includes('阳遁用一七四三局阴遁用九三六三局'), '论日奇法：三元局数阳 1/7/4、阴 9/3/6 原文在库');
  ok(qmHan.includes('杜门为直使加坎开坤惊震生巽景乾休兑死艮'), '论日奇法：庚子日八门飞宫原文在库');
  ok(qmHan.includes('景门为直使加乾休兑死艮伤离杜坎开坤惊震生巽'), '论日奇法：丁卯日八门飞宫原文在库');
  const g = mysticGatesDayChart({ y: 2024, m: 6, d: 5 });
  const d = mysticGatesDayChart({ y: 2025, m: 10, d: 25 });
  eq([g.日干支, g.遁, g.局, g.元, g.值符, g.值使, g.值使落宫, g.日干宫], ['庚子', '阳遁', '1局', '上元', '天辅', '杜门', 1, 3], '论日奇法：庚子日 阳1局上元 值符天辅/值使杜门/落1宫/日干宫3 对拍');
  eq([d.日干支, d.遁, d.局, d.元, d.值符, d.值使, d.值使落宫, d.日干宫], ['丁卯', '阴遁', '9局', '上元', '天英', '景门', 6, 3], '论日奇法：丁卯日 阴9局上元 值符天英/值使景门/落6宫/日干宫3 对拍');
  const doorStr = (r) => [1, 2, 3, 4, 6, 7, 8, 9].map((p) => (r.cells.find((c) => c.宫 === p).门 || '').replace('门', '')).join('');
  eq(doorStr(g), '杜休死惊伤生景开', '日家八门：本法维持转盘环序（庚子日）');
  ok(doorStr(g) !== '杜开惊生景休死伤', '论日奇法八门飞宫（杜开惊生景休死伤）与本法转盘环序异说并存不合并');
  const fD = FEATURES.find((x) => x.key === 'mystic-gates-day');
  ok(fD && fD.source.includes('《奇门法窍·论日奇法》'), '排日家注册表出处含《奇门法窍·论日奇法》');
  const outD = mysticGatesDayText(ent).text;
  ok(outD.includes('奇门法窍·论日奇法') && outD.includes('异说并存不合并') && outD.includes('转盘环序'), '排日家出料带论日奇法对拍与八门/定元异说声明');
}

/* ---------- 4. 刻家：奇门法窍无刻家专篇，仍维持 C ---------- */
{
  ok(!/刻家|刻局|一百刻/.test(qmHan), '奇门法窍全本：论年/月/日/时奇法无刻家/刻局/一百刻专篇');
  const q = SOURCES['8A.9 奇门刻家专篇（底本待补）'];
  eq([q.状态, q.分级], ['库外（C 档）', 'C'], '8A.9 奇门刻家专篇：仍不可得，维持 C');
  ok(q['核实依据'].includes('第十五辑复查（2026-12-31）'), '8A.9：已记明第十五辑复查（奇门法窍全本无刻家）');
  const fQ = FEATURES.find((x) => x.key === 'mystic-gates-quarter');
  ok(fQ && !fQ.source.includes('奇门法窍'), '排刻家注册表不误挂奇门法窍（无刻家条文）');
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('qimen-qifa-calibration.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
