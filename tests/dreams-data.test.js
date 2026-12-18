/**
 * tests/dreams-data.test.js —— 周公解梦 4686 条词库接入与出料
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { findDream } from '../src/core/dreams/index.js';
import { dreamsText } from '../src/core/features/render/independent.js';
import { seedJsonData } from '../src/core/common/lazy-data.js';
import { analyze } from '../src/core/features/analyzer.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ds = JSON.parse(readFileSync(join(ROOT, 'src/core/dreams/data/dreams.json'), 'utf8'));

let pass = 0, fail = 0;
function eq(actual, expected, label) {
  const a = typeof actual === 'object' ? JSON.stringify(actual) : String(actual);
  const e = typeof expected === 'object' ? JSON.stringify(expected) : String(expected);
  if (a === e) pass += 1;
  else { fail += 1; console.error(`✗ ${label}: 期望 ${e}，实际 ${a}`); }
}
function ok(cond, label) { if (cond) pass += 1; else { fail += 1; console.error(`✗ ${label}`); } }

eq(ds.length, 4686, '周公解梦词库 4686 条');
const snake = findDream('蛇', ds, 8);
ok(snake.length === 8, '蛇 命中 8 条（limit）');
eq(snake[0].q, '蛇', '完全相等优先排第一');
ok(snake.every((x) => x.q.includes('蛇')), '结果均含关键词');
eq(findDream('', ds, 5).length, 0, '空词不检索');
eq(findDream('不存在的梦象xyz', ds, 5).length, 0, '无命中返回空');

const ent = { date: { year: 2005, month: 6, day: 9 }, time: { hour: 0, minute: 0 }, gender: 'female' };
seedJsonData('dreams.json', ds);

const r = await dreamsText(ent, '解梦 蛇');
ok(r.text && r.text.includes('【周公解梦词库】') && r.text.includes('4686'), '词库出料标条数');
ok(r.text.includes('梦象「蛇」'), '词库出料含命中的梦象');
ok(r.text.includes('证据档 C'), '词库出料标 C');
const r2 = await dreamsText(ent, '梦见蛇是什么意思');
ok(r2.text && r2.text.includes('梦象「蛇」'), '梦见…是什么意思是抽出关键词');
const r3 = await dreamsText(ent, '梦占四法梦象');
ok(r3.text && r3.text.includes('【梦占四法】'), '无关键词回到梦占四法');
const r4 = await dreamsText(ent, '解梦 不存在的梦象xyz');
ok(r4.text && r4.text.includes('【梦占四法】'), '无命中回到梦占四法');
const a = await analyze('解梦 蛇');
ok(a.type === 'results' && a.results[0].key === 'dreams' && a.results[0].text.includes('周公解梦词库'), 'analyzer 命中解梦词库');

export const passed = pass;
export const failed = fail;
export function run() { return { passed: pass, failed: fail }; }
if (fail) { console.error(`dreams-data: 通过 ${pass} 项，失败 ${fail} 项`); process.exitCode = 1; }
else console.log(`dreams-data: 通过 ${pass} 项，失败 0 项`);
