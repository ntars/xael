/**
 * tests/guanyin.test.js —— 观音灵签百签索引与检索 + 出料
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { getLot, searchLots, lotHeadline } from '../src/core/guanyin/index.js';
import { guanyinText } from '../src/core/features/render/guanyin.js';
import { seedJsonData } from '../src/core/common/lazy-data.js';
import { analyze } from '../src/core/features/analyzer.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const lots = JSON.parse(readFileSync(join(ROOT, 'src/core/guanyin/data/lots100.json'), 'utf8'));

let pass = 0, fail = 0;
function eq(actual, expected, label) {
  const a = typeof actual === 'object' ? JSON.stringify(actual) : String(actual);
  const e = typeof expected === 'object' ? JSON.stringify(expected) : String(expected);
  if (a === e) pass += 1;
  else { fail += 1; console.error(`✗ ${label}: 期望 ${e}，实际 ${a}`); }
}
function ok(cond, label) { if (cond) pass += 1; else { fail += 1; console.error(`✗ ${label}`); } }

eq(lots.length, 100, '签数 100 支');
const counts = { 上签: 0, 中签: 0, 下签: 0 };
for (const x of lots) counts[x.level] += 1;
eq(counts, { 上签: 23, 中签: 59, 下签: 18 }, '简等制分布 23/59/18');

const l1 = getLot(1, lots);
eq([l1.no, l1.name, l1.level, l1.poem[0]], [1, '钟离成道', '上签', '开天辟地做良缘'], '第 1 签钟离成道上签');
eq(getLot('12', lots).name, '武吉遇师', '签号可传字符串');
eq(getLot(0, lots), null, '签号 0 无');
eq(getLot(101, lots), null, '签号 101 无');
eq(lotHeadline(l1), '第1签 · 钟离成道（上签）', '签头行');

ok(searchLots('钟离成道', lots, 5).some((x) => x.no === 1), '按签名检索命中第 1 签');
ok(searchLots('姻缘', lots, 5).length > 0, '按签文关键词姻缘可检');
ok(searchLots('不存在的关键词xyz', lots, 5).length === 0, '查无关键词返回空');
eq(searchLots('', lots, 5).length, 0, '空关键词不检索');

seedJsonData('guanyin100.json', lots);
const t1 = await guanyinText({}, '观音灵签 第1签');
ok(t1.text && t1.text.includes('【观音灵签】第1签 · 钟离成道（上签）'), '出料含签头');
ok(t1.text.includes('开天辟地做良缘') && t1.text.includes('解曰：'), '出料含签诗解曰');
ok(t1.text.includes('发其祥') || t1.text.includes('分门断语：'), '出料含分门断语');
ok(t1.text.includes('证据档：C'), '出料标 C');
const t2 = await guanyinText({}, '观音灵签 第十二签');
ok(t2.text && t2.text.includes('第12签 · 武吉遇师'), '中文数字签号解析');
const t2b = await guanyinText({}, '观音灵签百签 第12签');
ok(t2b.text && t2b.text.includes('第12签 · 武吉遇师'), '功能名「观音灵签百签」不截走签号');
const t3 = await guanyinText({}, '观音灵签 钟离成道');
ok(t3.text && t3.text.includes('检索「钟离成道」命中') && t3.text.includes('第1签 · 钟离成道'), '关键词检索出料');
const t4 = await guanyinText({}, '观音灵签百签');
ok(!!t4.prompt, '无参数 → prompt');
const t5 = await guanyinText({}, '观音灵签 第101签');
ok(!!t5.prompt, '签号越界 → prompt');
const t6 = await guanyinText({}, '观音灵签 完全查不到的词');
ok(t6.text && t6.text.includes('未检到'), '查无关键词说明');

const a = await analyze('观音灵签 第一签');
ok(a.type === 'results' && a.results[0].key === 'guanyin' && a.results[0].text.includes('钟离成道'), 'analyzer 命中观音灵签');

export const passed = pass;
export const failed = fail;
export function run() { return { passed: pass, failed: fail }; }
if (fail) { console.error(`guanyin: 通过 ${pass} 项，失败 ${fail} 项`); process.exitCode = 1; }
else console.log(`guanyin: 通过 ${pass} 项，失败 0 项`);
