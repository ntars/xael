/**
 * tests/qimen-qifa-patterns.test.js —— 第十七辑：以《奇门法窍》格局/神煞章核校解奇门格局
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { MEN_PO, mysticGatesPatternsOf } from '../src/core/mystic-gates/patterns.js';
import { starVerdictOf } from '../src/core/mystic-gates/star-states.js';
import { FEATURES } from '../src/core/features/registry.js';
import { mysticGatesPatternsText } from '../src/core/features/render/mystic-gates.js';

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
const ent = { date: { year: 2024, month: 12, day: 25 }, time: { hour: 23 } };

/* ---------- 1. 迫制章原文与 MEN_PO 8/8 对拍 ---------- */
{
  ok(qmHan.includes('六仪最忌击刑三奇最忌入墓与迫制'), '论奇仪迫制：六仪击刑/三奇入墓迫制原文在库');
  ok(qmHan.includes('吉门迫制吉事不成凶门迫制凶灾尤甚'), '论八门迫制：吉门被迫/凶门被迫判语原文在库');
  ok(qmHan.includes('门迫者开惊二门临震巽二宫金克木也休门临离宫水克火也生死二门临坎宫土克水也伤杜二门临坤艮二宫木克土也景门临乾兑二宫火克金也'), '门宫迫制：八门克宫门迫表原文在库');
  ok(qmHan.includes('宫迫者谓开惊两门临离宫火克金也休门临坤艮二宫土克水也生死两门临震巽二宫木克土也伤杜两门临乾兑二宫金克木也景门临坎宫水克火也'), '门宫迫制：宫克门宫迫表原文在库');
  const exp = { 开: [3, 4], 休: [9], 生: [1], 景: [6, 7], 伤: [2, 8], 杜: [2, 8], 死: [1], 惊: [3, 4] };
  const norm = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, [...v].sort((a, b) => a - b)]).sort());
  eq(norm(MEN_PO), norm(exp), '门迫：MEN_PO 八门 8/8 与《门宫迫制》门迫表相符（景临乾兑 6/7）');
  const p = mysticGatesPatternsOf({ y: 2024, m: 1, d: 1, h: 23 });
  const po = (p.凶格 || []).find((x) => x.name === '门迫');
  ok(po && po.宫 === 8 && String(po.义).includes('凶门被迫') && String(po.义).includes('凶灾尤甚'), '门迫：2024-01-01 23时 杜门临8宫判「凶门被迫，凶灾尤甚」与论八门迫制相符');
  ok(String(p.缺口 || '').includes('景六七') && String(p.缺口 || '').includes('宫迫'), '缺口说明：已改为景六七并注明《门宫迫制》宫迫表未收');
  const fP = FEATURES.find((x) => x.key === 'mystic-gates-patterns');
  ok(fP && ['论奇仪迫制', '论八门迫制', '门宫迫制'].every((x) => fP.source.includes(`《奇门法窍·${x}》`)), '解奇门格局注册表出处含奇门法窍迫制 3 章');
  const outP = mysticGatesPatternsText(ent).text;
  ok(outP.includes('门宫迫制') && outP.includes('MEN_PO 8/8') && outP.includes('宫迫 GONG_PO 8/8') && outP.includes('生克数组') && outP.includes('不自动判吉凶'), '解奇门格局出料带门迫/宫迫 8/8 对拍与义/和生克数组说明');
}

/* ---------- 2. 异说并存（不合并） ---------- */
{
  ok(qmHan.includes('甲子直符戊辰时甲戌直符己卯时甲申直符庚寅时甲午直符辛丑时甲辰直符壬子时甲寅直符癸亥时') && qmHan.includes('凡六癸时为门伏阴阳两局皆同'), '论伏吟反吟：六时星伏/六癸时门伏原文在库');
  const p = mysticGatesPatternsOf({ y: 2024, m: 12, d: 25, h: 23 });
  const fu = (p.凶格 || []).filter((x) => x.name === '伏吟');
  ok(fu.length === 8 && String(fu[0].义).includes('同干伏吟'), '伏吟异说：本法仍按天盘干=地盘干（同干伏吟，8 宫），不并收星伏/门伏');
  ok(qmHan.includes('天网者八门俱伏第十干归本局之时即癸酉癸丑癸未癸巳癸卯癸亥也') && qmHan.includes('甲寅直符癸亥时临中五宫为天网四张'), '论天网时：六癸时八门俱伏/甲寅癸亥中五天网四张原文在库（异说并存）');
  ok(qmHan.includes('大凶无气化为吉小凶无气亦同之'), '论九星旺相：大凶无气化为吉/小凶无气亦同之原文在库');
  const sv = starVerdictOf('天英', '辰');
  eq([sv.本等, sv.气, sv.判], ['小凶', '旺', '忧'], '九星旺相异说：本法仍依宝鉴「小凶有气亦丁忧」（天英火辰月旺→忧），不并收法窍「小凶无气不足虑」');
  ok(qmHan.includes('天上三奇不墓宫地下三奇墓支兼'), '论奇墓（后章）：天上三奇不墓宫/地下三奇墓支兼原文在库（与前章三奇入墓说并存）');
  ok(qmHan.includes('门宫星奇仪落空亡者不凶吉者不吉') && qmHan.includes('星门衰旺惟乎时令十干之衰旺存乎方位') && qmHan.includes('如地盘三奇入墓为主事则暗昧为欲不为进退狐疑不决反覆之象'), '论奇仪空亡/星门时干衰旺/三盘入墓原文在库（本法未实现/异说，如实并记）');
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('qimen-qifa-patterns.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
