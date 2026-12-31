/**
 * tests/qimen-yihe.test.js —— 第十九辑：门生宫/宫生门（义）、比和（和）判格
 * 与迫判分开、原文条件照录、不自动判吉凶；并记旺相/天地盘/日时未实现。
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import {
  MEN_PO, GONG_PO, MEN_SHENG_GONG, GONG_SHENG_MEN, MEN_GONG_BIHE,
  mysticGatesPatternsOf,
} from '../src/core/mystic-gates/patterns.js';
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
const ent = { date: { year: 2024, month: 1, day: 1 }, time: { hour: 1 } };

/* ---------- 1. 原文条件与三表 8/8、五类分区 ---------- */
{
  ok(qmHan.includes('凡门生宫是客来生主合吉格此时利主虽是门生宫合凶格防有暗计埋藏审而用之大抵合得吉格方为全美'), '论门宫生克：门生宫条件原文在库');
  ok(qmHan.includes('凡宫生门者乃主生客宜施恩布德赏赐招安又曰我生者谓之子孙先宜恩育百事利迟久必祯祥'), '论门宫生克：宫生门条件原文在库');
  ok(qmHan.includes('凡八门九宫比和为主客相投如开加兑伤加巽之类乃金见金木见木若合吉格三奇万事大吉'), '论门宫生克：比和条件原文在库');
  ok(qmHan.includes('以上宫门逢旺气相生则受生之人大吉逢衰受克则受克之人招凶'), '论门宫生克：旺相休囚条件原文在库');
  ok(qmHan.includes('凡八门与宫比和为主为客皆和门生宫为客生主宫克门为主强客弱门克宫为客伤主宫生门为客强主弱'), '论宫门奇仪生克吉凶：五类关系原文在库');
  const norm = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, [...v].sort((a, b) => a - b)]).sort());
  const exp = {
    MSG: { 开: [1], 惊: [1], 休: [3, 4], 生: [6, 7], 死: [6, 7], 伤: [9], 杜: [9], 景: [2, 8] },
    GSM: { 开: [2, 8], 惊: [2, 8], 休: [6, 7], 生: [9], 死: [9], 伤: [1], 杜: [1], 景: [3, 4] },
    BH: { 开: [6, 7], 惊: [6, 7], 休: [1], 生: [2, 8], 死: [2, 8], 伤: [3, 4], 杜: [3, 4], 景: [9] },
  };
  eq(norm(MEN_SHENG_GONG), norm(exp.MSG), '门生宫（义）：MEN_SHENG_GONG 八门 8/8 与五行生克表相符');
  eq(norm(GONG_SHENG_MEN), norm(exp.GSM), '宫生门（义）：GONG_SHENG_MEN 八门 8/8 与五行生克表相符');
  eq(norm(MEN_GONG_BIHE), norm(exp.BH), '比和（和）：MEN_GONG_BIHE 八门 8/8 与同五行表相符');
  let bad = 0;
  for (const men of Object.keys(exp.MSG)) {
    const all = [];
    for (const tbl of [MEN_PO, GONG_PO, MEN_SHENG_GONG, GONG_SHENG_MEN, MEN_GONG_BIHE]) all.push(...(tbl[men] || []));
    const uniq = [...new Set(all)].sort((a, b) => a - b);
    if (uniq.join(',') !== '1,2,3,4,6,7,8,9' || all.length !== 8) bad += 1;
  }
  eq(bad, 0, '五类关系（门迫/宫迫/门生宫/宫生门/比和）每门恰好覆盖八宫各一次（8 门 × 8 宫 = 64，无重无漏）');
  eq([Object.keys(MEN_SHENG_GONG).length, Object.keys(GONG_SHENG_MEN).length, Object.keys(MEN_GONG_BIHE).length], [8, 8, 8], '三表八门全备');
}

/* ---------- 2. 实际盘面：与迫判分开、条件照录、不自动判吉凶 ---------- */
{
  const r = mysticGatesPatternsOf({ y: 2024, m: 1, d: 1, h: 1 });
  eq(r.生克.map((x) => x.宫 + x.name + x.类).join(' '), '1宫生门义 7门生宫义 8门生宫义', '2024-01-01 1时：生克 3 项（宫生门1/门生宫7/门生宫8）');
  const relations = [...r.凶格.filter((x) => x.name === '门迫' || x.name === '宫迫'), ...r.生克];
  eq(relations.length, 8, '同盘五类关系合计 8 项（门迫1+宫迫4+生克3=8，每门一宫一关系）');
  ok(![...r.吉格, ...r.凶格].some((x) => /门生宫|宫生门|比和/.test(x.name)), '生克（义/和）不混入吉格/凶格数组（与迫判分开）');
  ok(r.生克.every((x) => String(x.义).includes('不自动判吉凶') && String(x.义).includes('《奇门法窍·论门宫生克》')), '生克判语逐条带原文条件与出处，不自动判吉凶');
  ok(r.生克.find((x) => x.name === '门生宫').义.includes('合吉格，此时利主') && r.生克.find((x) => x.name === '门生宫').义.includes('合凶格，防有暗计、埋藏'), '门生宫：照录原文合吉格/合凶格条件');
  ok(r.生克.find((x) => x.name === '宫生门').义.includes('宜施恩、布德、赏赐、招安') && r.生克.find((x) => x.name === '宫生门').义.includes('百事利迟，久必祯祥'), '宫生门：照录原文施恩/百事利迟条件');
  const r0 = mysticGatesPatternsOf({ y: 2024, m: 1, d: 1, h: 0 });
  const bi = (r0.生克 || []).find((x) => x.name === '比和');
  ok(bi && bi.类 === '和' && bi.宫 === 1 && String(bi.义).includes('合吉格三奇，万事大吉') && String(bi.义).includes('分利主客'), '比和（和）：2024-01-01 0时 休门临1宫，照录合吉格/合凶格条件');
  ok(String(r0.缺口 || '').includes('生克') && String(r0.缺口 || '').includes('旺相休囚') && String(r0.缺口 || '').includes('天地盘生克') && String(r0.缺口 || '').includes('日时主客'), '缺口：注明生克条件照录、旺相深层与天地盘生克/日时主客未实现');
  const out = mysticGatesPatternsText(ent).text;
  ok(out.includes('门宫生克（义/和，与迫判分开，不自动判吉凶）') && out.includes('生克细目') && out.includes('宫生门——'), '出料：门宫生克单列并附生克细目');
  ok(out.includes('论天地盘生克') && out.includes('论日时主客') && out.includes('未实现'), '出料参证：注明天地盘生克/日时主客已核未实现');
  const fP = FEATURES.find((x) => x.key === 'mystic-gates-patterns');
  ok(fP && fP.source.includes('《奇门法窍·论门宫生克》') && fP.source.includes('《奇门法窍·论宫门奇仪生克吉凶》'), '注册表出处含论门宫生克/论宫门奇仪生克吉凶');
}

/* ---------- 3. 天地盘生克/日时主客等断法原文在库（未实现/异说并记） ---------- */
{
  ok(qmHan.includes('天盘星克地盘星凡谋为一切等事多是非惊忧不免若地盘星克天盘星是为有力我克者休有始无终为主百战百胜'), '论天地盘生克原文在库（未实现）');
  ok(qmHan.includes('凡占事先以日主为己身次以时支为用事'), '论日时主客原文在库（未实现）');
  ok(qmHan.includes('五行有生中克如金生水水盛则金沉') && qmHan.includes('如上克下者利为客下克上利为主上生下利主下生上利客上下比合主客皆利'), '论五行生克制化/论星生旺吉凶原文在库（核后无直接判格对应，不硬挂）');
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('qimen-yihe.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
