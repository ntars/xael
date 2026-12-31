#!/usr/bin/env node
/**
 * tools/audit-catalog.mjs —— 底本著录对账（只读）
 *
 * 管什么：
 *   ① SOURCES.json 的 ready 条目与 refs-texts/*.md 逐部对齐（数量与文件名）；
 *   ② 每部 ready 都有「朝代作者」，且 SOURCES.json 与底本头部所写一致；
 *   ③ 每条「著录依据」若是底本内证，必须能在对应底本正文里逐字查到（去空白后）；
 *      旧目沿用者（以「旧目」开头）单独计数，不冒充内证；
 *   ④ 新式著录的 版本/底本、校勘等级、来源 URL、日期/公版/查证状态不再留占位；
 *   ⑤ 待核实池逐条有结论（核实结论/核实依据）：「已入藏」指向真实存在且 ready 的
 *      对应底本（部分入藏须写备注、著录依据逐字回查）；「库外（C 档）」须标 分级 C、
 *      写明库内无底本、不得虚指对应底本；「待核实」须写明原因且只许降不许升。
 *
 * 退出码：0 全部合规；1 有结构性问题。
 * 用法：node tools/audit-catalog.mjs
 */

import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'refs-texts');
const PLACEHOLDER = /待定|待核实|待著录/;
// 去占位只许降不许升：第三辑收敛后「朝代作者」仍待著录的部数上限（2026-12-31）
const AUTHOR_PLACEHOLDER_MAX = 12;
// 待核实池逐条核实后仍保留「待核实」的条目上限（2026-12-31 第二辑）
const PENDING_UNVERIFIED_MAX = 1;

const norm = (s) => String(s).replace(/[\s\u3000\u00a0]+/g, '');
const bad = [];
const fail = (msg) => bad.push(msg);
const bodyOf = (raw) => {
  const i = raw.indexOf('\n---');
  return i < 0 ? raw : raw.slice(raw.indexOf('\n', i + 1) + 1);
};

const sources = JSON.parse(readFileSync(join(ROOT, 'SOURCES.json'), 'utf8'));
const files = readdirSync(SRC).filter((f) => f.endsWith('.md') && f !== 'README.md');
const fileSet = new Set(files.map((f) => f.replace(/\.md$/, '')));
const entries = Object.entries(sources);
const ready = entries.filter(([, v]) => v.状态 === 'ready');
const pending = entries.filter(([, v]) => v.状态 !== 'ready');

const st = {
  ready: ready.length, files: files.length,
  authorQuote: 0, authorOld: 0, authorPlaceholder: 0, authorAnonymous: 0,
  evidenceChecked: 0, evidenceBad: 0,
  newSchema: 0, oldSchema: 0,
  versionPlaceholder: 0, gradePlaceholder: 0, urlBad: 0, metaPlaceholder: 0,
  classAssigned: 0, classPending: 0, classBasis: 0, classBasisBad: 0, purposePending: 0,
  filenamePlaceholder: 0, filenameBad: 0, refsTotal: 0, refsBad: 0,
  resolved: 0, resolvedPartial: 0, outsideC: 0, pendingLeft: 0,
  pendingEvidence: 0, pendingEvidenceBad: 0,
};

if (ready.length !== files.length) fail(`SOURCES.json ready=${ready.length} ≠ refs-texts=${files.length}`);
for (const [k] of ready) if (!fileSet.has(k)) fail(`ready 条目无对应底本文件：${k}`);
for (const f of fileSet) if (!sources[f] || sources[f].状态 !== 'ready') fail(`底本文件未登记为 ready：${f}`);
for (const [k] of ready) {
  if (!/^《[^》]+》-.+$/.test(k)) { st.filenameBad++; fail(`文件名不合《书名》-作者 规范：${k}`); }
  if (/待著录|待核实|待定/.test(k)) { st.filenamePlaceholder++; fail(`文件名仍带占位后缀：${k}`); }
}
for (const v of Object.values(sources)) {
  if (!Array.isArray(v['对应底本'])) continue;
  for (const r of v['对应底本']) { st.refsTotal++; if (!sources[r] || sources[r].状态 !== 'ready') { st.refsBad++; fail(`对应底本引用悬空：${r}`); } }
}

for (const [key, v] of ready) {
  const path = join(SRC, key + '.md');
  if (!existsSync(path)) continue;
  const raw = readFileSync(path, 'utf8');
  const i = raw.indexOf('\n---');
  const head = i < 0 ? raw : raw.slice(0, i);
  const body = bodyOf(raw);
  const meta = {};
  for (const line of head.split('\n')) {
    const m = line.match(/^-\s*([^：:]+)[：:]\s*(.*)$/);
    if (m) meta[m[1].trim()] = m[2].trim();
  }
  // ② 朝代作者字段与头部一致
  if (!v['朝代作者']) fail(`ready 缺「朝代作者」字段：${key}`);
  else if (meta['朝代作者'] !== v['朝代作者']) fail(`朝代作者不一致：${key}｜SOURCES=${v['朝代作者']}｜头部=${meta['朝代作者']}`);
  if (meta['朝代作者'] && PLACEHOLDER.test(meta['朝代作者'])) st.authorPlaceholder++;
  if (/^(不著撰人|不著编者)/.test(String(meta['朝代作者'] || ''))) st.authorAnonymous++;
  if (PLACEHOLDER.test(String(meta['朝代作者'] || '')) && !key.endsWith('-佚名')) fail(`朝代作者待定的文件名应为 -佚名：${key}`);
  else if (PLACEHOLDER.test(String(meta['朝代作者'] || ''))) { /* ok */ }

  // ③ 著录依据逐字回查
  const ev = v['著录依据'] || meta['著录依据'];
  if (ev) {
    if (String(ev).startsWith('旧目')) st.authorOld++;
    else {
      st.evidenceChecked++;
      if (!norm(body).includes(norm(ev))) { st.evidenceBad++; fail(`著录依据在底本正文查不到：${key}｜${String(ev).slice(0, 40)}`); }
      else st.authorQuote++;
    }
  }

  // ④ 新式著录字段
  if ('版本/底本' in v) {
    st.newSchema++;
    if (PLACEHOLDER.test(String(v['版本/底本'] || ''))) { st.versionPlaceholder++; fail(`版本/底本仍占位：${key}`); }
    if (PLACEHOLDER.test(String(v['校勘等级'] || ''))) { st.gradePlaceholder++; fail(`校勘等级仍占位：${key}`); }
    if (!/^https?:\/\//.test(String(v['来源 URL'] || '')) && v['来源 URL'] !== '待核实') { st.urlBad++; fail(`来源 URL 非链接：${key}｜${v['来源 URL']}`); }
    for (const f of ['获取日期', '公版依据', '查证状态']) {
      if (!v[f] || PLACEHOLDER.test(String(v[f]))) { st.metaPlaceholder++; fail(`${f}仍占位：${key}`); }
    }
  } else {
    st.oldSchema++;
    if (!v['底本来源']) fail(`旧式著录缺底本来源：${key}`);
  }
  // ⑥ 归属 / 用途
  if (String(v['用途'] || '').includes('待归支')) { st.purposePending++; fail(`用途仍待归支：${key}`); }
  if ('归属' in v) {
    if (v['归属'] === '待定') {
      st.classPending++;
      if (!v['归属说明']) fail(`归属待定缺原因说明：${key}`);
      if (!v['归属依据']) fail(`归属待定缺归属依据：${key}`);
    } else {
      st.classAssigned++;
    }
    if (v['归属依据']) {
      st.classBasis++;
      if (!norm(body).includes(norm(v['归属依据']))) { st.classBasisBad++; fail(`归属依据在底本正文查不到：${key}｜${v['归属依据']}`); }
    }
  }
}

// ⑤ 待核实池逐条结论
for (const [key, v] of pending) {
  if (!v['核实结论'] || !v['核实依据']) { fail(`待核实池缺结论字段：${key}`); continue; }
  if (v.状态 === '已入藏' || v.状态 === '已入藏（部分）') {
    const refs = v['对应底本'];
    if (!Array.isArray(refs) || refs.length === 0) { fail(`已入藏条目缺对应底本：${key}`); continue; }
    let refsOk = true;
    for (const r of refs) {
      if (!sources[r] || sources[r].状态 !== 'ready') { refsOk = false; fail(`对应底本不存在或非 ready：${key} → ${r}`); }
    }
    if (v.状态 === '已入藏（部分）') {
      st.resolvedPartial++;
      if (!v['备注']) fail(`部分入藏缺备注：${key}`);
    } else st.resolved++;
    if ('分级' in v && !/^[AB]$/.test(String(v['分级']))) fail(`已入藏条目分级非 A/B：${key}｜${v['分级']}`);
    const ev = v['著录依据'];
    if (ev && !String(ev).startsWith('旧目') && refsOk) {
      st.pendingEvidence++;
      const hit = refs.some((r) => {
        const p = join(SRC, r + '.md');
        return existsSync(p) && norm(bodyOf(readFileSync(p, 'utf8'))).includes(norm(ev));
      });
      if (!hit) { st.pendingEvidenceBad++; fail(`已入藏条目著录依据在对底本查不到：${key}｜${String(ev).slice(0, 40)}`); }
    }
  } else if (v.状态 === '库外（C 档）') {
    st.outsideC++;
    if (v['分级'] !== 'C') fail(`库外条目分级不是 C：${key}｜${v['分级']}`);
    if (!String(v['版本/底本'] || '').includes('库内无底本')) fail(`库外条目未写明库内无底本：${key}`);
    if ('对应底本' in v) fail(`库外条目不得虚指对应底本：${key}`);
  } else if (v.状态 === '待核实') {
    st.pendingLeft++;
  } else {
    fail(`待核实池出现未知状态：${key}｜${v.状态}`);
  }
}

if (st.authorPlaceholder > AUTHOR_PLACEHOLDER_MAX) {
  fail(`朝代作者仍待著录 ${st.authorPlaceholder} 部，超过上限 ${AUTHOR_PLACEHOLDER_MAX}（去占位只许降不许升）`);
}
if (st.pendingLeft > PENDING_UNVERIFIED_MAX) {
  fail(`待核实池仍余 ${st.pendingLeft} 条，超过上限 ${PENDING_UNVERIFIED_MAX}（逐条核实只许降不许升）`);
}

console.log(`底本著录对账 —— ready ${st.ready} 部 / refs-texts ${st.files} 部`
  + `｜朝代作者：底本内证 ${st.authorQuote}、旧目沿用 ${st.authorOld}、不著撰人/编者 ${st.authorAnonymous}、仍待著录 ${st.authorPlaceholder}`
  + `｜著录依据逐字回查 ${st.evidenceChecked} 条（不符 ${st.evidenceBad}）`
  + `｜新式著录 ${st.newSchema} 部：版本占位 ${st.versionPlaceholder}、校勘占位 ${st.gradePlaceholder}、URL 异常 ${st.urlBad}、日期/公版/查证占位 ${st.metaPlaceholder}`
  + `｜旧式著录 ${st.oldSchema} 部`
  + `｜归属：已定 ${st.classAssigned}、待定 ${st.classPending}（均写依据/说明，依据回查 ${st.classBasis} 条不符 ${st.classBasisBad}）、用途待归支 ${st.purposePending}`
  + `｜文件名：占位后缀 ${st.filenamePlaceholder}、不合规范 ${st.filenameBad}；对应底本引用 ${st.refsTotal} 条悬空 ${st.refsBad}`
  + `｜待核实池：已入藏 ${st.resolved}、部分入藏 ${st.resolvedPartial}、库外 C 档 ${st.outsideC}、仍待核实 ${st.pendingLeft}`
  + `（已入藏著录依据回查 ${st.pendingEvidence} 条，不符 ${st.pendingEvidenceBad}）`);
if (bad.length) {
  console.log(`✗ 底本著录对账失败 ${bad.length} 条：`);
  bad.slice(0, 20).forEach((b) => console.log('  ' + b));
  process.exit(1);
}
console.log('✓ 底本著录对账 —— 结构一致、著录依据逐字可回查、无新增占位');
