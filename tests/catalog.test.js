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
let authorPlaceholder = 0, filenamePlaceholder = 0, quoteChecked = 0, quoteBad = 0, oldCatalog = 0, authorAnonymous = 0;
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
  if (/^(不著撰人|不著编者)/.test(String(meta['朝代作者'] || ''))) authorAnonymous++;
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
eq(authorPlaceholder, 12, '朝代作者仍待著录 12 部（只许降不许升）');
eq(filenamePlaceholder, 0, '文件名不再带「待著录」占位后缀（465 部已改名）');
ok(ready.every(([k]) => /^《[^》]+》-.+$/.test(k)), '511 部文件名均为《书名》-作者 规范');
ok(ready.every(([k]) => !/待著录|待核实|待定/.test(k)), '511 部文件名无占位后缀');
const phAuthor = ready.filter(([, v]) => PLACEHOLDER.test(String(v['朝代作者'] || '')));
eq(phAuthor.length, 12, '朝代作者待定 12 部');
ok(phAuthor.every(([k]) => k.endsWith('-佚名')), '作者待定 12 部文件名统一收作 -佚名');
eq(ready.filter(([k, v]) => !PLACEHOLDER.test(String(v['朝代作者'] || '')) && k.slice(k.lastIndexOf('》-') + 2) === v['朝代作者']).length, 474, '文件名后缀与朝代作者一致 474 部（含新改名 453 部）');
let allRefs = 0, allRefsBad = 0;
for (const [, v] of Object.entries(sources)) {
  if (!Array.isArray(v['对应底本'])) continue;
  for (const r of v['对应底本']) { allRefs++; if (!sources[r] || sources[r].状态 !== 'ready') allRefsBad++; }
}
eq(allRefs, 48, '对应底本引用 48 条');
eq(allRefsBad, 0, '对应底本引用无悬空（每条都指向 ready 底本）');
eq(quoteChecked, 447, '底本内证著录依据 447 条');
eq(quoteBad, 0, '著录依据逐字回查 0 条不符');
eq(oldCatalog, 6, '旧目沿用 6 条（如实标注待核）');
eq(authorAnonymous, 123, '不著撰人/不著编者 123 部（道藏本无署名 102 + 其他无署名/旧题 21）');
const leftTitles = ready.filter(([, v]) => PLACEHOLDER.test(String(v['朝代作者'] || ''))).map(([k]) => (k.match(/《([^》]+)》/) || [])[1]);
eq(leftTitles.sort().join('、'), ['葬书','东坡易传','事林广记别集','事林广记前集','事林广记后集','六壬存验','六壬寻源','壬占汇选','奇门法窍','吕祖年谱海山奇遇','铜符铁卷','周易集解'].sort().join('、'), '仍待著录 12 部名单固定（底本节录无署名且旧目无作者）');

// 归属 / 用途去占位（第三辑附）
const withClass = ready.filter(([, v]) => '归属' in v);
eq(withClass.length, 489, '新式著录 489 部有归属字段');
eq(withClass.filter(([, v]) => v['归属'] === '待定').length, 22, '归属待定 22 部（均写原因说明）');
eq(withClass.filter(([, v]) => v['归属'] === '待定' && v['归属说明']).length, 22, '归属待定 22 部均写归属说明');
eq(ready.filter(([, v]) => String(v['用途'] || '').includes('待归支')).length, 0, '用途待归支 0 部');
eq(ready.filter(([, v]) => v['归属依据']).length, 67, '归属依据 67 条');
let classBad = 0;
for (const [key, v] of ready) {
  if (!v['归属依据']) continue;
  const raw = readFileSync(join(SRC, key + '.md'), 'utf8');
  const i = raw.indexOf('\n---');
  const body = i < 0 ? raw : raw.slice(raw.indexOf('\n', i + 1) + 1);
  if (!norm(body).includes(norm(v['归属依据']))) classBad++;
}
eq(classBad, 0, '归属依据逐字回查 0 条不符');

// 待核实池逐条核实（第二辑）
const resolved = pending.filter(([, v]) => v.状态 === '已入藏');
const partial = pending.filter(([, v]) => v.状态 === '已入藏（部分）');
const outsideC = pending.filter(([, v]) => v.状态 === '库外（C 档）');
const left = pending.filter(([, v]) => v.状态 === '待核实');
eq(pending.length, 199, '待核实池 199 条（164 待核实 + 31 已入藏 + 4 新增核心缺书）');
eq(resolved.length, 34, '已入藏 34 条（第一辑 31 + 第二辑 3）');
eq(partial.length, 4, '已入藏（部分）4 条');
eq(outsideC.length, 160, '库外（C 档）160 条');
eq(left.length, 1, '仍待核实 1 条（只许降不许升）');
let refBad = 0, conclBad = 0, cBad = 0, evBad = 0, evChecked = 0;
for (const [k, v] of pending) {
  if (!v['核实结论'] || !v['核实依据']) conclBad++;
  if (v.状态 === '已入藏' || v.状态 === '已入藏（部分）') {
    if (!Array.isArray(v['对应底本']) || !v['对应底本'].length) refBad++;
    else {
      for (const r of v['对应底本']) if (!sources[r] || sources[r].状态 !== 'ready') refBad++;
      if (v.状态 === '已入藏（部分）' && !v['备注']) refBad++;
      const ev = v['著录依据'];
      if (ev && !String(ev).startsWith('旧目')) {
        evChecked++;
        const hit = v['对应底本'].some((r) => {
          const raw = readFileSync(join(SRC, r + '.md'), 'utf8');
          const i = raw.indexOf('\n---');
          const body = i < 0 ? raw : raw.slice(raw.indexOf('\n', i + 1) + 1);
          return norm(body).includes(norm(ev));
        });
        if (!hit) evBad++;
      }
    }
  }
  if (v.状态 === '库外（C 档）') {
    if (v['分级'] !== 'C' || !String(v['版本/底本'] || '').includes('库内无底本') || '对应底本' in v) cBad++;
  }
}
eq(refBad, 0, '已入藏/部分入藏对应底本真实存在、ready，部分入藏有备注');
eq(conclBad, 0, '待核实池每条都有核实结论与核实依据');
eq(cBad, 0, '库外 C 档条目分级 C、写明库内无底本、不虚指对应底本');
eq(evChecked, 7, '已入藏条目带著录依据 7 条');
eq(evBad, 0, '已入藏条目著录依据逐字回查 0 条不符');
for (const k of ['3D.6 八宅明镜', '3D.3 阳宅十书', '6.17 鳌头通书（逐日宜忌）', '6.18 象吉通书（逐日宜忌）', '8A.9 奇门刻家专篇（底本待补）', '8A.10 奇门飞盘专篇（底本待补）']) {
  ok(sources[k] && sources[k].状态 === '库外（C 档）' && /核心缺书|0 命中/.test(sources[k]['核实依据'] || ''), `核心缺书登记：${k}`);
}
for (const k of ['3A.1 青乌先生葬经（青乌经）', '3A.6 葬法十二杖', '8B.8 六壬金口诀']) {
  ok(sources[k] && sources[k].状态 === '已入藏' && sources[k]['对应底本'].length === 1, `第二辑新入藏：${k}`);
}

export const passed = pass;
export const failed = fail;
export function run() { return { passed: pass, failed: fail }; }
if (fail) { console.error(`catalog: 通过 ${pass} 项，失败 ${fail} 项`); process.exitCode = 1; }
else console.log(`catalog: 通过 ${pass} 项，失败 0 项`);
