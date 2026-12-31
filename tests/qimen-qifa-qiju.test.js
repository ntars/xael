/**
 * tests/qimen-qifa-qiju.test.js —— 第十六辑：奇门法窍起例章（超接置闰/拆局补局/中宫/中五/寄宫）
 * 核校时家拆补定局与寄宫；并补入论天辅时（与宝鉴六甲时异说并存）。
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { mysticGatesHourChart } from '../src/core/mystic-gates/hour-chart.js';
import { mysticGatesPatternsOf } from '../src/core/mystic-gates/patterns.js';
import { FEATURES } from '../src/core/features/registry.js';
import { mysticGatesHourText, mysticGatesPatternsText } from '../src/core/features/render/mystic-gates.js';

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

/* ---------- 1. 起例章原文在库 ---------- */
{
  ok(qmHan.includes('以交节之日视何甲巳符头分元定局') && qmHan.includes('改因日定元因元定局'), '论超接置闰：交节符头分元定局原文在库（底本「甲巳」巳当作己）');
  ok(qmHan.includes('只视甲己符头与节气较量而分先后') && qmHan.includes('今之拆补之法不可不遵而用之'), '论拆局补局：甲己符头/拆补法原文在库');
  ok(qmHan.includes('其中五属土无卦气之所属寄居于坤若星则有九以天禽位居中宫'), '论中宫：寄居坤二/天禽居中宫原文在库');
  ok(qmHan.includes('天禽虽寄二宫重借死门以配之') && qmHan.includes('中五随时令寄宫'), '论中五：天禽寄二宫借死门/中五随时令寄宫原文在库');
  ok(qmHan.includes('随乎时令所值之节气寄于四维') && qmHan.includes('立春寄艮用生门立夏寄巽用杜门立秋寄坤用死门立冬寄乾用开门'), '论寄宫：随时令寄四维原文在库');
  ok(qmHan.includes('究不若随时令寄宫于四维'), '论中宫：随时令寄宫于四维（异说）原文在库');
}

/* ---------- 2. 时家拆补定局对拍 ---------- */
{
  const a = mysticGatesHourChart({ y: 2024, m: 12, d: 21, h: 12 });
  const b = mysticGatesHourChart({ y: 2024, m: 12, d: 25, h: 23 });
  const c = mysticGatesHourChart({ y: 2024, m: 6, d: 21, h: 0 });
  eq([a.节气, a.局, a.干支.日.join('')], ['大雪', '下元1局', '己未'], '拆补对拍：2024-12-21 己未日（下元符头）大雪下元1局');
  eq([b.节气, b.局, b.干支.日.join('')], ['冬至', '上元1局', '甲子'], '拆补对拍：2024-12-25 甲子日（上元符头）冬至上元1局');
  eq([c.节气, c.局, c.干支.日.join('')], ['芒种', '中元3局', '丙辰'], '拆补对拍：2024-06-21 丙辰日（中元符头）芒种中元3局');
  // 中五寄坤二：阳3局甲申旬（庚在中五）→ 值符天芮（禽寄）、值使死门（借死门）
  eq([c.值符, c.值使], ['天芮', '死门'], '中五寄宫：旬首落中五 值符天芮(禽)/值使死门 与论中五「天禽寄二宫借死门」相符');
  ok(c.cells.some((x) => String(x.星).includes('天芮(禽)')), '中五寄宫：天禽寄天芮同宫（cells 带天芮(禽)）');
  const fH = FEATURES.find((x) => x.key === 'mystic-gates-hour');
  ok(fH && ['论超接置闰', '论拆局补局', '论中宫', '论中五', '论寄宫'].every((x) => fH.source.includes(`《奇门法窍·${x}》`)), '排奇门注册表出处含奇门法窍起例/寄宫 5 章');
  const outH = mysticGatesHourText(ent).text;
  ok(outH.includes('奇门法窍·论超接置闰') && outH.includes('论拆局补局') && outH.includes('拆补定元相符') && outH.includes('异说并存不合并'), '排奇门出料带起例对拍与寄宫异说声明');
}

/* ---------- 3. 寄宫异说（不合并） ---------- */
{
  const a = mysticGatesHourChart({ y: 2024, m: 6, d: 21, h: 0 });
  eq(a.值使, '死门', '寄宫异说：本法从论中宫/论中五寄坤二（值使死门，HOME5=2），不采论寄宫随时令寄四维');
  ok(qmHan.includes('立春寄艮用生门') && qmHan.includes('立冬寄乾用开门'), '寄宫异说：论寄宫四维寄宫原文在库');
}

/* ---------- 4. 解奇门格局·论天辅时 异说 ---------- */
{
  ok(qmHan.includes('甲己之日己巳时乙庚之日甲申时丙辛之日甲午时丁壬之日甲辰时戊癸之日甲寅时'), '论天辅时：五合时原文在库');
  ok(qmHan.includes('天辅者天皇大帝之辅'), '论天辅时：篇首题名原文在库（与宝鉴六甲时异说并存）');
  const p = mysticGatesPatternsOf({ y: 2024, m: 12, d: 25, h: 23 });
  ok((p.吉格 || []).some((x) => x.name === '天辅时'), '解奇门格局：甲子时按《宝鉴》六甲时出天辅时（不并收五合时）');
  const fP = FEATURES.find((x) => x.key === 'mystic-gates-patterns');
  ok(fP && fP.source.includes('《奇门法窍·论天辅时》'), '解奇门格局注册表出处含《奇门法窍·论天辅时》');
  const outP = mysticGatesPatternsText(ent).text;
  ok(outP.includes('奇门法窍·论天辅时') && outP.includes('异说并存不合并'), '解奇门格局出料带论天辅时异说声明');
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('qimen-qifa-qiju.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
