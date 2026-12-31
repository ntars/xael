/**
 * tests/uncited-books-3.test.js —— 第十辑：《易林补遗》《李虚中命书》接入后的逐条对拍
 *
 * 覆盖 2 部原被引为 0 的已入藏底本：
 *   《易林补遗》→ 排六爻 / 解六爻旺衰（飞伏四类、用神取用、月破、旬空补虚、伏神取用）
 *   《李虚中命书》→ 查天乙贵人（十天干天乙贵人二支）
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { PALACES, GUA_INDEX, yaGanZhi, ZHI_WX, WX_SHENG, WX_KE, YONG } from '../src/core/six-lines/tables.js';
import { flyingHidden } from '../src/core/six-lines/cast.js';
import { monthRelation } from '../src/core/six-lines/strength.js';
import { voidVerdict } from '../src/core/six-lines/void.js';
import { TIANYI, tianyiOf } from '../src/core/tianyi/index.js';
import { FEATURES } from '../src/core/features/registry.js';
import { sixLinesText, sixLinesStrengthText } from '../src/core/features/render/six-lines.js';
import { tianyiText } from '../src/core/features/render/extra.js';

let pass = 0, fail = 0;
function eq(actual, expected, label) {
  const a = typeof actual === 'object' ? JSON.stringify(actual) : actual;
  const e = typeof expected === 'object' ? JSON.stringify(expected) : expected;
  if (a === e) pass += 1; else { fail += 1; console.error(`✗ ${label}: 期望 ${e}，实际 ${a}`); }
}
function ok(cond, label) { if (cond) pass += 1; else { fail += 1; console.error(`✗ ${label}`); } }

const DIR = new URL('../refs-texts/', import.meta.url);
const files = readdirSync(DIR);
const readBook = (title) => {
  const f = files.find((x) => x.startsWith(`《${title}》-`));
  if (!f) throw new Error('missing book ' + title);
  const raw = readFileSync(join(fileURLToPath(DIR), f), 'utf8');
  const i = raw.indexOf('\n---');
  const body = i < 0 ? raw : raw.slice(raw.indexOf('\n', i + 1) + 1);
  return { body, flat: raw.replace(/\s+/g, '') };
};
const ent = { date: { year: 2024, month: 2, day: 10 }, time: { hour: 12 }, gender: 'male' };

/* ---------- 1. 《易林补遗·易林总断章第一》原文在库（全本无点，比对去标点） ---------- */
{
  const { body } = readBook('易林补遗');
  const han = body.replace(/[^\u3400-\u4dbf\u4e00-\u9fff]/g, '');
  const has = (q) => han.includes(q.replace(/[^\u3400-\u4dbf\u4e00-\u9fff]/g, ''));
  ok(has('易林总断章第一'), '易林补遗：易林总断章第一在库');
  ok(has('飞伏在二仪交换定然，阳伏阴而阴伏阳'), '易林补遗：飞伏阴阳互换原文在库');
  ok(has('飞来生伏得长生') && has('飞能克伏必无财也'), '易林补遗：飞生伏/飞克伏原文在库');
  ok(has('伏克飞神为出暴') && has('伏生飞名为泄气'), '易林补遗：伏克飞/伏生飞原文在库');
  ok(has('若卦内有用神不居空陷，不必更取伏神，如六爻不见主象者却取伏神推之'), '易林补遗：伏神取用原文在库');
  ok(has('如婚姻卦内，男占妇，以财为主，女占夫，以鬼为先。儒学以文书为用，仕宦以官鬼为凭'), '易林补遗：用神取用原文在库');
  ok(has('月乃提纲，动静之爻皆可克'), '易林补遗：月乃提纲原文在库');
  ok(has('倘若月建来冲，名为月破'), '易林补遗：月破定义原文在库');
  ok(has('凡爻值空亡便为落陷，若变为相冲或得日辰冲者，皆为补虚填实，不为空也'), '易林补遗：空亡补虚填实原文在库');
}

/* ---------- 2. 飞伏生克四类 64 卦 × 6 爻 = 384 格逐条对拍 ---------- */
{
  let cnt = 0, diff = 0; const labels = new Set();
  for (const list of Object.values(PALACES)) {
    for (const [name] of list) {
      const info = GUA_INDEX[name];
      const gz = yaGanZhi(info.下, info.上);
      const fh = flyingHidden(info, gz);
      for (const h of fh) {
        const f = h.飞神.五行; const v = h.伏神.五行;
        const exp = WX_SHENG[f] === v ? '飞生伏'
          : WX_KE[f] === v ? '飞克伏'
            : WX_SHENG[v] === f ? '伏生飞'
              : WX_KE[v] === f ? '伏克飞' : '比和';
        cnt += 1;
        labels.add(exp);
        if (!h.飞伏关系.startsWith(exp)) diff += 1;
      }
    }
  }
  eq(cnt, 384, '易林补遗：飞伏 64 卦×6 爻 = 384 格');
  eq(diff, 0, '易林补遗：飞伏四类（飞生伏/飞克伏/伏生飞/伏克飞）384/384 与五行生克相符');
  eq([...labels].sort().join(','), ['伏克飞', '伏生飞', '比和', '飞克伏', '飞生伏'].sort().join(','), '易林补遗：飞伏五类标签齐全');
  const qian = flyingHidden(GUA_INDEX['乾为天'], yaGanZhi('乾', '乾'));
  eq(qian.every((h) => h.飞伏关系 === '比和'), true, '易林补遗：乾为天八纯飞伏同位六爻皆比和');
}

/* ---------- 3. 用神取用（YONG）9 条对拍 ---------- */
{
  const cases = { 婚姻: '妻财', 丈夫: '官鬼', 学业: '父母', 文书: '父母', 事业: '官鬼', 功名: '官鬼', 求财: '妻财', 官司: '官鬼', 子女: '子孙' };
  eq(Object.entries(cases).filter(([k, v]) => YONG[k] !== v).length, 0, '易林补遗：用神取用 9/9 与 YONG 相符（婚姻男占财/女占夫取鬼/儒学文书取父/仕宦功名取官）');
}

/* ---------- 4. 月破、月建克、旬空冲实 对拍 ---------- */
{
  eq(monthRelation('酉', '金', '卯').类, '月破', '易林补遗：月建来冲名为月破（卯月酉爻）');
  eq(monthRelation('卯', '木', '卯').类, '临月建', '易林补遗：爻临月建不为破（卯月卯爻）');
  eq(monthRelation('寅', '木', '酉').类, '月克', '易林补遗：月乃提纲可克爻（酉月寅木）');
  eq(voidVerdict('子', '水', '午', '午', false, []).类, '冲空则实（不作空论）', '易林补遗：空亡得日辰冲者补虚填实（日支午冲子）');
  eq(voidVerdict('子', '水', '午', '午', false, ['午']).类, '冲空则实（不作空论）', '易林补遗：空亡得动爻冲者补虚填实（动支午冲子）');
  ok(!/冲空/.test(voidVerdict('子', '水', '寅', '卯', false, []).类), '易林补遗：空亡无冲不作冲空论');
}

/* ---------- 5. 《李虚中命书》天乙贵人 10 干对拍 ---------- */
{
  const { body, flat } = readBook('李虚中命书');
  const quote = '甲戊庚得乙丑癸未，乙得庚子戊申，己得丙子甲申，丙丁得丁酉乙亥，壬癸得乙卯癸巳，六辛得丙寅戊午是也';
  ok(flat.includes(quote), '李虚中命书：天乙贵人原文在库');
  const groups = [
    ['甲戊庚', '丑未'], ['乙', '子申'], ['己', '子申'],
    ['丙丁', '酉亥'], ['壬癸', '卯巳'], ['辛', '寅午'],
  ];
  let diff = 0, cnt = 0;
  for (const [stems, branches] of groups) {
    for (const g of stems) {
      cnt += 1;
      const got = [...TIANYI[g]].sort().join('');
      const exp = [...branches].sort().join('');
      if (got !== exp) diff += 1;
    }
  }
  eq(cnt, 10, '李虚中命书：天乙贵人十天干齐全');
  eq(diff, 0, '李虚中命书：天乙贵人 10/10 与 TIANYI 相符');
  eq([...tianyiOf('甲').贵人].sort().join(''), '丑未', '李虚中命书：甲戊庚得丑未（与 TIANYI 一致）');
  eq([...tianyiOf('辛').贵人].sort().join(''), ['寅', '午'].sort().join(''), '李虚中命书：六辛得寅午（与 TIANYI 一致）');
}

/* ---------- 6. 注册表出处与出料 ---------- */
{
  const f6 = FEATURES.find((x) => x.key === 'six-lines');
  const fs = FEATURES.find((x) => x.key === 'six-lines-strength');
  const ft = FEATURES.find((x) => x.key === 'tianyi');
  ok(f6 && f6.source.includes('《易林补遗·易林总断章第一》'), '排六爻注册表出处含《易林补遗·易林总断章第一》');
  ok(fs && fs.source.includes('《易林补遗·易林总断章第一》'), '解六爻旺衰注册表出处含《易林补遗·易林总断章第一》');
  ok(ft && ft.source.includes('《李虚中命书》'), '查天乙贵人注册表出处含《李虚中命书》');
  ok(sixLinesText(ent, '六爻').text.includes('易林补遗·易林总断章第一'), '排六爻出料带《易林补遗》参证');
  ok(sixLinesStrengthText(ent, '求财').text.includes('易林补遗·易林总断章第一'), '解六爻旺衰出料带《易林补遗》参证');
  ok(tianyiText(ent, '甲').text.includes('李虚中命书'), '查天乙贵人出料带《李虚中命书》参证');
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('uncited-books-3.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
