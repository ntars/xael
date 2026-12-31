/**
 * tests/qimen-gongpo.test.js —— 第十八辑：补「宫迫」判格（《奇门法窍·门宫迫制》宫克门表）
 * 与门迫并列、逐条对拍；并接入《论宫门奇仪生克吉凶/论门宫生克》方向对拍。
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { MEN_PO, GONG_PO, mysticGatesPatternsOf } from '../src/core/mystic-gates/patterns.js';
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

/* ---------- 1. 原文与宫迫表 8/8 ---------- */
{
  ok(qmHan.includes('宫迫者谓开惊两门临离宫火克金也休门临坤艮二宫土克水也生死两门临震巽二宫木克土也伤杜两门临乾兑二宫金克木也景门临坎宫水克火也'),
    '门宫迫制：宫迫（宫克门）表原文在库');
  ok(qmHan.includes('吉门迫宫宫迫吉门则吉事不吉凶事不凶或凶门迫宫宫迫凶门则灾殃尤甚'),
    '门宫迫制：宫迫吉门/凶门判语原文在库');
  ok(qmHan.includes('凡八门与宫比和为主为客皆和门生宫为客生主宫克门为主强客弱门克宫为客伤主宫生门为客强主弱'),
    '论宫门奇仪生克吉凶：门克宫/宫克门方向原文在库');
  ok(qmHan.includes('凡门生宫是客来生主合吉格此时利主') && qmHan.includes('凡八门克宫乃客来伤主') && qmHan.includes('凡宫克门谓之主克客'),
    '论门宫生克：门克宫/宫克门原文在库');
  const exp = { 开: [9], 惊: [9], 休: [2, 8], 生: [3, 4], 死: [3, 4], 伤: [6, 7], 杜: [6, 7], 景: [1] };
  const norm = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, [...v].sort((a, b) => a - b)]).sort());
  eq(norm(GONG_PO), norm(exp), '宫迫：GONG_PO 八门 8/8 与《门宫迫制》宫克门表相符');
  let overlap = 0;
  for (const men of Object.keys(exp)) {
    for (const p of exp[men]) if ((MEN_PO[men] || []).includes(p)) overlap += 1;
  }
  eq(overlap, 0, '门迫/宫迫：同一门同一宫五行克向互斥，0 处重叠（8 门 × 2 表）');
  eq(Object.keys(GONG_PO).length, 8, '宫迫：八门全备（8/8）');
}

/* ---------- 2. 同盘并列呈现（门迫 + 宫迫；吉门/凶门判语） ---------- */
{
  const r = mysticGatesPatternsOf({ y: 2024, m: 1, d: 1, h: 1 });
  const po = (r.凶格 || []).filter((x) => x.name === '门迫');
  const gp = (r.凶格 || []).filter((x) => x.name === '宫迫');
  eq([po.length, gp.length], [1, 4], '2024-01-01 1时：同盘门迫 1 项 + 宫迫 4 项并列（不合并）');
  ok(po.some((x) => x.宫 === 4 && String(x.义).includes('凶门被迫') && String(x.义).includes('凶灾尤甚')), '门迫：惊门临4宫 凶门被迫/凶灾尤甚');
  ok(gp.some((x) => x.宫 === 2 && String(x.义).includes('休门临2宫为吉门宫迫') && String(x.义).includes('吉事不吉，凶事不凶') && String(x.义).includes('吉门迫宫、宫迫吉门')), '宫迫：休门临2宫 吉门宫迫「吉事不吉，凶事不凶」');
  ok(gp.some((x) => x.宫 === 9 && String(x.义).includes('开门临9宫为吉门宫迫')), '宫迫：开门临9宫 吉门宫迫');
  ok(gp.some((x) => x.宫 === 3 && String(x.义).includes('死门临3宫为凶门宫迫') && String(x.义).includes('灾殃尤甚') && String(x.义).includes('凶门迫宫、宫迫凶门')), '宫迫：死门临3宫 凶门宫迫「灾殃尤甚」');
  ok(gp.some((x) => x.宫 === 6 && String(x.义).includes('伤门临6宫为凶门宫迫')), '宫迫：伤门临6宫 凶门宫迫');
  ok(!po.some((p) => gp.some((g) => g.宫 === p.宫)), '同盘：门迫与宫迫分属不同宫位（同一宫不同时两判）');
  eq([...po, ...gp].every((x) => String(x.义).includes('《奇门法窍·门宫迫制》') || x.name === '门迫'), true, '宫迫判语带原文出处，可点回');
}

/* ---------- 3. 出处、出料与缺口 ---------- */
{
  const fP = FEATURES.find((x) => x.key === 'mystic-gates-patterns');
  ok(fP && ['门宫迫制', '论宫门奇仪生克吉凶', '论门宫生克'].every((x) => fP.source.includes(`《奇门法窍·${x}》`)), '解奇门格局注册表出处含门宫迫制/论宫门奇仪生克吉凶/论门宫生克');
  const out = mysticGatesPatternsText(ent).text;
  ok(out.includes('宫迫 GONG_PO 8/8') && out.includes('吉事不吉，凶事不凶') && out.includes('灾殃尤甚') && out.includes('生克数组') && out.includes('不自动判吉凶'), '解奇门格局出料带宫迫 8/8、吉凶判语与义/和生克数组说明');
  const r = mysticGatesPatternsOf({ y: 2024, m: 1, d: 1, h: 1 });
  ok(String(r.缺口 || '').includes('宫迫依') && String(r.缺口 || '').includes('生克') && String(r.缺口 || '').includes('未实现') && !String(r.缺口 || '').includes('义/和）未收'), '缺口：已收宫迫与义/和生克数组，注明旺相/天地盘/日时未实现（旧「义/和未收」已改）');
  ok(String(r.破格提示 || '').includes('宫迫'), '破格提示：已列宫迫');
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('qimen-gongpo.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
