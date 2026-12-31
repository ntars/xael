/**
 * tests/ylby-full.test.js —— 第十二辑：《易林补遗》全本补入 + 余章逐条对拍
 *
 * 全本 145 章（据殆知阁电子文本全本，仅删现代标点与空白，无点本）；
 * 余章中与现行排六爻/解六爻旺衰用神、原神/忌神/仇神规则对应者逐条对拍；
 * 异说（六畜禽兽章以子孙为主、求医疗病章以子孙为主）如实并记、不合并。
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { YONG } from '../src/core/six-lines/tables.js';
import { sixLinesStrengthOf } from '../src/core/six-lines/strength.js';
import { FEATURES } from '../src/core/features/registry.js';
import { sixLinesText, sixLinesStrengthText } from '../src/core/features/render/six-lines.js';

let pass = 0, fail = 0;
function eq(actual, expected, label) {
  const a = typeof actual === 'object' ? JSON.stringify(actual) : actual;
  const e = typeof expected === 'object' ? JSON.stringify(expected) : expected;
  if (a === e) pass += 1; else { fail += 1; console.error(`✗ ${label}: 期望 ${e}，实际 ${a}`); }
}
function ok(cond, label) { if (cond) pass += 1; else { fail += 1; console.error(`✗ ${label}`); } }

const DIR = new URL('../refs-texts/', import.meta.url);
const files = readdirSync(DIR);
const f = files.find((x) => x.startsWith('《易林补遗》-'));
const raw = readFileSync(join(fileURLToPath(DIR), f), 'utf8');
const hi = raw.indexOf('\n---');
const body = raw.slice(raw.indexOf('\n', hi + 1) + 1);
const han = body.replace(/[^\u3400-\u4dbf\u4e00-\u9fff]/g, '');
const has = (q) => han.includes(q.replace(/[^\u3400-\u4dbf\u4e00-\u9fff]/g, ''));
const ent = { date: { year: 2024, month: 2, day: 10 }, time: { hour: 14 }, gender: 'male' };

/* ---------- 1. 全本著录与结构 ---------- */
{
  ok(raw.slice(0, 1800).includes('全本 145 章') && raw.includes('殆知阁电子文本（GitHub daizhigev20'), '易林补遗全本：版本/底本与来源已著录');
  ok(raw.includes('来源URL：https://raw.githubusercontent.com/garychowcmu/daizhigev20/'), '易林补遗全本：来源URL已著录');
  ok(raw.includes('获取日期：2026-12-31') && raw.includes('公有领域'), '易林补遗全本：获取日期与公版依据已著录');
  ok(raw.includes('底本句读：底本原无标点（殆知阁转录所加现代标点不取）'), '易林补遗全本：明示不取现代标点');
  ok(raw.includes('仅删现代标点与空白，文字与次序照录不改'), '易林补遗全本：整理说明如实记录');
  const toc = [...body.matchAll(/^- (.+章第[一二三四五六七八九十百牛]+)$/gm)];
  const heads = [...body.matchAll(/^## (.+章第[一二三四五六七八九十百牛]+)$/gm)];
  eq(toc.length, 145, '易林补遗全本：目录 145 章');
  eq(heads.length, 145, '易林补遗全本：正文 145 章');
  ok(heads[0][1] === '易林总断章第一' && heads[144][1] === '归宗还俗章第一百四十五', '易林补遗全本：首尾章正确');
  ok(heads.some((m) => m[1] === '审役轻重章第四牛一'), '易林补遗全本：底本讹字「第四牛一」照录不改');
  ok(body.includes('易林补遗（明朝）') && body.includes('著'), '易林补遗全本：底本题名行保留（著录依据可回查）');
  ok(body.includes('游魂化入归魂返舍回来大吉'), '易林补遗全本：末章正文在库');
  const content = body.replace(/^易林补遗（明朝）.*著$/m, '').replace(/（完）\s*$/, '');
  ok(!/[，。；：？！、“”‘’《》〈〉（）()?!]/.test(content), '易林补遗全本：正文无现代标点');
  const contentHan = content.replace(/[^\u3400-\u4dbf\u4e00-\u9fff]/g, '').length;
  ok(contentHan > 90000, '易林补遗全本：正文汉字 > 90000（实 ' + contentHan + '）');
}

/* ---------- 2. 余章用神取用逐条对拍（YONG / 用神） ---------- */
{
  // 婚姻嫁娶章第十
  ok(has('男占妇以财为主') && has('女占夫用鬼为先'), '易林补遗·婚姻嫁娶章第十：男财女鬼原文在库');
  eq([YONG['婚姻'], YONG['丈夫']], ['妻财', '官鬼'], '婚姻嫁娶章第十：男占妇妻财/女占夫官鬼与 YONG 相符');
  eq([sixLinesStrengthOf({ y: 2024, m: 2, d: 10, h: 14, 事: '婚姻' }).用神, sixLinesStrengthOf({ y: 2024, m: 2, d: 10, h: 14, 事: '丈夫' }).用神], ['妻财', '官鬼'], '婚姻嫁娶章第十：排盘用神实取 妻财/官鬼');
  // 六甲生产章第十七
  ok(has('子孙为儿女') && has('财作妻身'), '易林补遗·六甲生产章第十七：子孙儿女/财作妻身原文在库');
  eq([YONG['生育'], YONG['子女'], YONG['妻子']], ['子孙', '子孙', '妻财'], '六甲生产章第十七：生育/子女/妻子与 YONG 相符');
  // 应举科名章第二十八
  ok(has('取父母为用爻') && has('又重官爻'), '易林补遗·应举科名章第二十八：父母为用/官爻为凭原文在库');
  eq([YONG['学业'], YONG['考试'], YONG['文书'], YONG['功名'], YONG['事业']], ['父母', '父母', '父母', '官鬼', '官鬼'], '应举科名章第二十八：学业/考试/文书/功名/事业与 YONG 相符');
  // 身命造化章第七
  ok(has('占自己以世爻为主'), '易林补遗·身命造化章第七：占自己以世爻为主原文在库');
  eq([YONG['身命'], YONG['命运'], YONG['一生']], ['世', '世', '世'], '身命造化章第七：身命/命运/一生与 YONG 相符');
  // 水陆出行章第九十一
  ok(has('占自己以世爻为主') && has('占他人以用象为凭'), '易林补遗·水陆出行章第九十一：自占世爻/占他人用象原文在库');
  eq(YONG['出行'], '世', '水陆出行章第九十一：出行与 YONG 相符');
  // 官司胜负章第一百二十五
  ok(has('以官鬼为主') && has('世应为凭'), '易林补遗·官司胜负章第一百二十五：官鬼为主/世应为凭原文在库');
  eq(YONG['官司'], '官鬼', '官司胜负章第一百二十五：官司与 YONG 相符');
}

/* ---------- 3. 求财/文书章用神 + 原神/忌神/仇神对拍 ---------- */
{
  ok(has('将本求财以财为用') && has('若得子孙发动乃生财之神') && has('克子孙元神'), '易林补遗·求财觅利章第一百四：财为用/子孙生财/父克子孙元神原文在库');
  eq([YONG['求财'], YONG['财运'], YONG['生意']], ['妻财', '妻财', '妻财'], '求财觅利章第一百四：求财/财运/生意与 YONG 相符');
  const rc = sixLinesStrengthOf({ y: 2024, m: 2, d: 10, h: 14, 事: '求财' });
  eq([rc.用神, rc.元忌仇.原神.六亲, rc.元忌仇.忌神.六亲, rc.元忌仇.仇神.六亲], ['妻财', '子孙', '兄弟', '父母'], '求财觅利章第一百四：用神妻财、原神子孙、忌神兄弟、仇神父母 4/4 对拍');
  ok(has('取父母为用爻') && has('鬼是元神空不就') && has('财为忌客动难成'), '易林补遗·文书消息章第三十七：父母为用/鬼为元神/财为忌客原文在库');
  eq([YONG['文书'], YONG['学业'], YONG['考试']], ['父母', '父母', '父母'], '文书消息章第三十七：文书/学业/考试与 YONG 相符');
  const rw = sixLinesStrengthOf({ y: 2024, m: 2, d: 10, h: 14, 事: '文书' });
  eq([rw.用神, rw.元忌仇.原神.六亲, rw.元忌仇.忌神.六亲, rw.元忌仇.仇神.六亲], ['父母', '官鬼', '妻财', '子孙'], '文书消息章第三十七：用神父母、原神官鬼、忌神妻财、仇神子孙 4/4 对拍');
}

/* ---------- 4. 异说并存（不合并） ---------- */
{
  ok(has('皆看子孙') && has('以子孙为主'), '易林补遗·六畜禽兽章第六十：以子孙为主原文在库');
  eq([YONG['六畜'], YONG['牲畜'], YONG['养畜']], ['妻财', '妻财', '妻财'], '六畜禽兽章第六十：异说并存——本仓 YONG 六畜仍取妻财，不合并');
  ok(has('以子孙为主') && has('子为药剂应为医'), '易林补遗·求医疗病章第七十二：以子孙为主/应为医原文在库');
  eq([YONG['求医'], YONG['问医'], YONG['医药']], ['应', '应', '应'], '求医疗病章第七十二：异说并存——本仓 YONG 医药仍取应，不合并');
}

/* ---------- 5. 注册表出处与出料 ---------- */
{
  const f6 = FEATURES.find((x) => x.key === 'six-lines');
  const fs = FEATURES.find((x) => x.key === 'six-lines-strength');
  const chs = ['婚姻嫁娶章第十', '六甲生产章第十七', '应举科名章第二十八', '身命造化章第七', '水陆出行章第九十一', '官司胜负章第一百二十五', '求财觅利章第一百四', '文书消息章第三十七'];
  ok(f6 && chs.every((c) => f6.source.includes(`《易林补遗·${c}》`)), '排六爻注册表出处含《易林补遗》余章 8 条');
  ok(fs && fs.source.includes('《易林补遗·求财觅利章第一百四》') && fs.source.includes('《易林补遗·文书消息章第三十七》'), '解六爻旺衰注册表出处含《易林补遗》求财/文书二章');
  const t6 = sixLinesText(ent, '求财').text;
  ok(t6.includes('婚姻嫁娶章第十') && t6.includes('异说并存不合并'), '排六爻出料带余章对拍与异说声明');
  const ts = sixLinesStrengthText(ent, '求财').text;
  ok(ts.includes('求财觅利章第一百四') && ts.includes('文书消息章第三十七'), '解六爻旺衰出料带求财/文书二章对拍');
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('ylby-full.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
