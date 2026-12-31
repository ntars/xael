/**
 * tests/uncited-books-4.test.js —— 第十一辑：六壬专书接入与《易林补遗》缺章核对
 *
 * 覆盖：
 *   《易林补遗》节录本缺章核对（目录 145 章，正文仅存 易林总断章第一，不臆补）
 *   《六壬兵占》→ 排六壬（十干寄宫歌 10/10、卦体九课情）/ 查天乙贵人（贵人歌 10/10）
 *   《六壬括囊赋略疏》→ 排六壬（贵人顺逆 12/12）
 *   《六壬拃河棹》→ 查长生（长生图 10/10）；月将异说如实并记、不合并
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { STEM_LODGING, YUEJIANG } from '../src/core/six-ren/tables.js';
import { JIANG, placeHeavenlyGenerals } from '../src/core/six-ren/heavenly-generals.js';
import { TIANYI } from '../src/core/tianyi/index.js';
import { GAN_CHANGSHENG } from '../src/core/liuren-changsheng/index.js';
import { FEATURES } from '../src/core/features/registry.js';
import { sixRenText } from '../src/core/features/render/mystic-gates.js';
import { tianyiText, liurenChangshengText } from '../src/core/features/render/extra.js';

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
  return { raw, body, flat: raw.replace(/\s+/g, '') };
};
const ent = { date: { year: 2024, month: 2, day: 10 }, time: { hour: 12 }, gender: 'male' };

/* ---------- 1. 《易林补遗》节录本缺章核对（不臆补） ---------- */
{
  const { raw, body } = readBook('易林补遗');
  const chaps = [...body.matchAll(/^(.{2,14}章第[一二三四五六七八九十百]+)$/gm)].map((m) => m[1]);
  eq(new Set(chaps).size, 145, '易林补遗：目录列 145 章（总断章第一至归宗还俗章第一百四十五）');
  const first = body.indexOf('易林总断章第一');
  const actual = body.indexOf('易林总断章第一', first + 1);
  ok(actual > 0, '易林补遗：正文实际起于 易林总断章第一');
  ok(body.indexOf('天时晴雨章第二') >= 0 && body.indexOf('天时晴雨章第二', actual) === -1, '易林补遗：天时晴雨章第二仅见目录，正文缺章（不臆补）');
  ok(body.slice(actual).trimEnd().endsWith('（完）'), '易林补遗：节录本正文至总断章第一末（完）');
  ok(raw.slice(0, 1200).includes('节录本'), '易林补遗：底本头部明示节录本');
}

/* ---------- 2. 《六壬兵占》十干寄宫歌 10/10（OCR 己→巳） ---------- */
{
  const { body, flat } = readBook('六壬兵占');
  const line = (body.match(/甲课寅兮[^\n]*/) || [''])[0];
  ok(line.includes('甲课寅兮乙课辰，丙戊课己不须论。丁己课未庚申上，辛戌壬亥是其真。癸课原来丑宫坐'), '六壬兵占：十干寄宫歌原文在库（底本「丙戊课己」己当作巳）');
  const map = { 甲: '寅', 乙: '辰', 丙: '巳', 戊: '巳', 丁: '未', 己: '未', 庚: '申', 辛: '戌', 壬: '亥', 癸: '丑' };
  const stems = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  let diff = 0;
  stems.forEach((g, i) => { if (STEM_LODGING[i] !== ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'].indexOf(map[g])) diff += 1; });
  eq(diff, 0, '六壬兵占：十干寄宫歌 10/10 与 STEM_LODGING 相符（丙戊课己 OCR 兼容为巳）');
  const quote = '甲戊庚牛羊丑未，乙己鼠猴乡子申，丙丁猪鸡位亥酉，壬癸蛇兔藏巳卯，六壬逢马虎午寅，贵人得此方';
  ok(flat.includes(quote), '六壬兵占：贵人歌原文在库');
  const groups = [['甲戊庚', '丑未'], ['乙己', '子申'], ['丙丁', '亥酉'], ['壬癸', '巳卯'], ['辛', '午寅']];
  let gdiff = 0, gcnt = 0;
  for (const [gs, bs] of groups) {
    for (const g of gs) {
      gcnt += 1;
      if ([...TIANYI[g]].sort().join('') !== [...bs].sort().join('')) gdiff += 1;
    }
  }
  eq(gcnt, 10, '六壬兵占：贵人歌十天干齐全');
  eq(gdiff, 0, '六壬兵占：贵人歌 10/10 与命理 TIANYI 相符（六壬排盘用官修派干合推贵，异说并存不合并）');
  const nine = ['元首', '重审', '知一', '涉害', '蒿矢', '弹射', '昴星', '伏吟', '反吟', '八专', '别责'];
  eq(nine.filter((k) => !flat.includes(k)).length, 0, '六壬兵占：卦体九课情名目 11/11 俱见');
  ok(flat.includes('凡一上克下为用，卦名元首') && flat.includes('凡一下克上为用，卦名重审'), '六壬兵占：卦体元首/重审定义原文在库');
}

/* ---------- 3. 《六壬括囊赋略疏》贵人顺逆 12/12 ---------- */
{
  const { body, flat } = readBook('六壬括囊赋略疏');
  ok(flat.includes('以月将加于正时，用五行论其克贼'), '六壬括囊赋略疏：月将加正时/五行论克贼原文在库');
  ok(flat.includes('贵临地盘亥至辰六宫为顺，贵临地盘戌至巳六宫为逆'), '六壬括囊赋略疏：贵人顺逆原文在库');
  const SHUN = new Set([11, 0, 1, 2, 3, 4]);
  let diff = 0, checked = 0;
  for (let gui = 0; gui < 12; gui += 1) {
    if (gui === 4 || gui === 10) continue; // 辰戌二宫本仓依《六壬大全》以冲为神，另记异说
    const out = placeHeavenlyGenerals(gui);
    const next = out[(gui + 1) % 12];
    const prev = out[(gui - 1 + 12) % 12];
    checked += 1;
    if (SHUN.has(gui)) { if (next !== JIANG[1] || out[gui] !== JIANG[0]) diff += 1; }
    else if (prev !== JIANG[1] || out[gui] !== JIANG[0]) diff += 1;
  }
  eq(checked, 10, '六壬括囊赋略疏：贵人顺逆通则比对 10 宫（辰戌二宫另依《六壬大全》以冲为神）');
  eq(diff, 0, '六壬括囊赋略疏：贵人顺逆通则 10/10 相符（亥至辰顺、戌至巳逆）');
  eq([...SHUN].length, 6, '六壬括囊赋略疏：顺布六宫（亥子丑寅卯辰）');
  // 辰戌二宫：本仓从《六壬大全》「贵人临辰戌以冲为神」（辰→申逆、戌→寅顺），与括囊赋字面（辰顺戌逆）异说并存
  const chen = placeHeavenlyGenerals(4); const xu = placeHeavenlyGenerals(10);
  eq([chen[8], chen[7], xu[2], xu[3]], [JIANG[0], JIANG[1], JIANG[0], JIANG[1]], '六壬括囊赋略疏：辰戌以冲为神（辰→申逆、戌→寅顺）与本仓一致');
}

/* ---------- 4. 《六壬拃河棹》长生图 10/10 + 月将异说不合并 ---------- */
{
  const { body, flat } = readBook('六壬拃河棹');
  const line = (body.match(/子辛寅丙戊[^\n]*/) || [''])[0];
  ok(line.includes('子辛寅丙戊，卯癸巳生庚；午中单乙木，壬水是生申；酉中丁己是，甲木亥宫轮'), '六壬拃河棹：长生图原文在库');
  const map = { 甲: '亥', 乙: '午', 丙: '寅', 丁: '酉', 戊: '寅', 己: '酉', 庚: '巳', 辛: '子', 壬: '申', 癸: '卯' };
  let diff = 0, yinDiff = 0;
  for (const [g, z] of Object.entries(map)) {
    if (GAN_CHANGSHENG[g].长生 !== z) diff += 1;
    const yang = '甲丙戊庚壬'.includes(g);
    if (GAN_CHANGSHENG[g].行 !== (yang ? '顺' : '逆')) yinDiff += 1;
  }
  eq(diff, 0, '六壬拃河棹：十干长生 10/10 与 GAN_CHANGSHENG 相符');
  eq(yinDiff, 0, '六壬拃河棹：刚干顺数/柔干逆数 10/10 与阴阳顺逆相符');
  ok(flat.includes('刚干顺数，柔干逆数'), '六壬拃河棹：刚干顺数柔干逆数原文在库');
  ok(flat.includes('错认日躔为月将') && flat.includes('月将乃斗建之合神') && flat.includes('诸书皆候太阳过宫方换将'), '六壬拃河棹：月将异说原文在库（斗建合神 vs 太阳过宫）');
  eq([YUEJIANG.雨水, YUEJIANG.春分, YUEJIANG.夏至, YUEJIANG.冬至], [11, 10, 7, 1], '六壬拃河棹：月将异说不合并——本法仍依《六壬大全》中气换将（雨水亥/春分戌/夏至未/冬至丑）');
}

/* ---------- 5. 注册表出处与出料 ---------- */
{
  const f6 = FEATURES.find((x) => x.key === 'six-ren');
  const ft = FEATURES.find((x) => x.key === 'tianyi');
  const fc = FEATURES.find((x) => x.key === 'liuren-changsheng');
  ok(f6 && f6.source.includes('《六壬兵占·十干寄宫歌/卦体》《六壬括囊赋略疏》'), '排六壬注册表出处含《六壬兵占》《六壬括囊赋略疏》');
  ok(ft && ft.source.includes('《六壬兵占·贵人歌》'), '查天乙贵人注册表出处含《六壬兵占·贵人歌》');
  ok(fc && fc.source.includes('《六壬拃河棹·长生图》'), '查长生注册表出处含《六壬拃河棹·长生图》');
  const s6 = sixRenText(ent).text;
  ok(s6.includes('六壬兵占·十干寄宫歌') && s6.includes('六壬括囊赋略疏') && s6.includes('异说并存'), '排六壬出料带《六壬兵占》《六壬括囊赋略疏》参证与月将异说声明');
  ok(tianyiText(ent, '甲').text.includes('六壬兵占·贵人歌'), '查天乙贵人出料带《六壬兵占·贵人歌》参证');
  ok(liurenChangshengText(ent, '甲').text.includes('六壬拃河棹·长生图'), '查长生出料带《六壬拃河棹·长生图》参证');
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('uncited-books-4.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
