/**
 * tests/catalog.test.js —— 底本著录去占位（第一辑）回归断言
 *
 * 钉住四件事：
 *   ① SOURCES.json 511 部 ready 与 refs-texts 逐部对齐，且每部都有「朝代作者」；
 *   ② SOURCES.json 与底本头部所写一致；著录依据能逐字回到底本正文；
 *   ③ 新式著录的 版本/底本、校勘等级、来源 URL 不再留占位；
 *   ④ 待核实池的「已入藏」条目都指向真实底本，占位数只许降不许升。
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(new URL('..', import.meta.url)));
const SRC = join(ROOT, 'refs-texts');
const sources = JSON.parse(readFileSync(join(ROOT, 'SOURCES.json'), 'utf8'));
const files = readdirSync(SRC).filter((f) => f.endsWith('.md') && f !== 'README.md');
const ready = Object.entries(sources).filter(([, v]) => v.状态 === 'ready');
const pending = Object.entries(sources).filter(([, v]) => v.状态 !== 'ready');
const norm = (s) => String(s).replace(/[\s\u3000\u00a0]+/g, '');
const PLACEHOLDER = /待定|待核实|待著录/;

let pass = 0, fail = 0;
function eq(actual, expected, label) {
  const a = typeof actual === 'object' ? JSON.stringify(actual) : String(actual);
  const e = typeof expected === 'object' ? JSON.stringify(expected) : String(expected);
  if (a === e) pass += 1;
  else { fail += 1; console.error(`✗ ${label}: 期望 ${e}，实际 ${a}`); }
}
function ok(cond, label) { if (cond) pass += 1; else { fail += 1; console.error(`✗ ${label}`); } }

eq(ready.length, 511, 'SOURCES.json ready 511 部');
eq(files.length, 511, 'refs-texts 511 部');
const fileSet = new Set(files.map((f) => f.replace(/\.md$/, '')));
ok(ready.every(([k]) => fileSet.has(k)), 'ready 键与 refs-texts 文件名逐部对齐');
ok([...fileSet].every((f) => sources[f] && sources[f].状态 === 'ready'), '每部底本都有 ready 著录');

const headers = {};
let authorPlaceholder = 0, filenamePlaceholder = 0, quoteChecked = 0, quoteBad = 0, oldCatalog = 0;
let versionPh = 0, gradePh = 0, urlBad = 0, metaPh = 0, newSchema = 0, oldSchema = 0;
for (const [key, v] of ready) {
  const raw = readFileSync(join(SRC, key + '.md'), 'utf8');
  const i = raw.indexOf('\n---');
  const head = i < 0 ? raw : raw.slice(0, i);
  const body = i < 0 ? raw : raw.slice(raw.indexOf('\n', i + 1) + 1);
  const meta = {};
  for (const line of head.split('\n')) {
    const m = line.match(/^-\s*([^：:]+)[：:]\s*(.*)$/);
    if (m) meta[m[1].trim()] = m[2].trim();
  }
  headers[key] = meta;
  if (!v['朝代作者']) { fail += 1; console.error(`✗ 缺朝代作者字段：${key}`); }
  if (meta['朝代作者'] !== v['朝代作者']) { fail += 1; console.error(`✗ 朝代作者不一致：${key}`); }
  if (PLACEHOLDER.test(String(meta['朝代作者'] || ''))) authorPlaceholder++;
  if (/待著录/.test(key)) filenamePlaceholder++;
  if (v['著录依据']) {
    eq(meta['著录依据'], v['著录依据'], `头部著录依据一致：${key}`);
    if (String(v['著录依据']).startsWith('旧目')) oldCatalog++;
    else {
      quoteChecked++;
      if (!norm(body).includes(norm(v['著录依据']))) { quoteBad++; fail += 1; console.error(`✗ 著录依据查不到：${key}`); }
    }
  }
  if ('版本/底本' in v) {
    newSchema++;
    if (PLACEHOLDER.test(String(v['版本/底本'] || ''))) versionPh++;
    if (PLACEHOLDER.test(String(v['校勘等级'] || ''))) gradePh++;
    if (!/^https?:\/\//.test(String(v['来源 URL'] || '')) && v['来源 URL'] !== '待核实') urlBad++;
    for (const f of ['获取日期', '公版依据', '查证状态']) if (!v[f] || PLACEHOLDER.test(String(v[f]))) metaPh++;
  } else {
    oldSchema++;
    ok(!!v['底本来源'], `旧式著录有底本来源：${key}`);
  }
}
eq(newSchema, 489, '新式著录 489 部');
eq(oldSchema, 22, '旧式著录 22 部');
eq(versionPh, 0, '版本/底本零占位');
eq(gradePh, 0, '校勘等级零占位');
eq(urlBad, 0, '来源 URL 全部为链接或如实待核实');
eq(metaPh, 0, '获取日期 / 公版依据 / 查证状态零占位');
eq(authorPlaceholder, 173, '朝代作者仍待著录 173 部（只许降不许升）');
eq(filenamePlaceholder, 465, '文件名带「待著录」仍 465 部（阅读器按文件名向 GitHub 取件，改名须与远端同步）');
eq(quoteChecked, 286, '底本内证著录依据 286 条');
eq(quoteBad, 0, '著录依据逐字回查 0 条不符');
eq(oldCatalog, 6, '旧目沿用 6 条（如实标注待核）');

// 待核实池
const resolved = pending.filter(([, v]) => String(v.状态).startsWith('已入藏'));
const left = pending.filter(([, v]) => v.状态 === '待核实');
eq(resolved.length, 31, '待核实池已入藏 31 条');
eq(left.length, 164, '待核实池仍待核实 164 条');
let refBad = 0;
for (const [k, v] of resolved) {
  if (!Array.isArray(v['对应底本']) || !v['对应底本'].length) refBad++;
  else for (const r of v['对应底本']) if (!sources[r] || sources[r].状态 !== 'ready') refBad++;
}
eq(refBad, 0, '已入藏条目对应底本全部真实存在且 ready');

export const passed = pass;
export const failed = fail;
export function run() { return { passed: pass, failed: fail }; }
if (fail) { console.error(`catalog: 通过 ${pass} 项，失败 ${fail} 项`); process.exitCode = 1; }
else console.log(`catalog: 通过 ${pass} 项，失败 0 项`);
