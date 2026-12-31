#!/usr/bin/env node
/**
 * tools/rename-refs.mjs —— refs-texts 占位文件名规范化（第四辑）
 *
 * 干什么：把 refs-texts/ 下仍带「-佚名（待著录）」占位后缀的底本按 SOURCES.json 已确定的
 *   「朝代作者」改名（正文一字不动）：
 *     · 有确定朝代作者 → 《书名》-<朝代作者>.md；
 *     · 朝代作者仍待定（12 部）→ 《书名》-佚名.md（去掉占位后缀，保留佚名）。
 *   同步改写 SOURCES.json 的键（保持原键序）与所有「对应底本」引用；不改底本正文。
 *   改名与索引在同一工作区原子完成，与远端推送同一 commit，避免线上 404。
 *
 * 用法：node tools/rename-refs.mjs           # 只报告
 *       node tools/rename-refs.mjs --apply   # 落盘（改名文件 + 重写 SOURCES.json）
 */

import { readdirSync, readFileSync, writeFileSync, renameSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'refs-texts');
const APPLY = process.argv.includes('--apply');
const PLACEHOLDER = /待定|待核实|待著录/;

const sources = JSON.parse(readFileSync(join(ROOT, 'SOURCES.json'), 'utf8'));
const files = new Set(readdirSync(SRC).filter((f) => f.endsWith('.md') && f !== 'README.md'));

const map = new Map();
const collisions = [];
for (const [key, v] of Object.entries(sources)) {
  if (v.状态 !== 'ready') continue;
  if (!key.endsWith('-佚名（待著录）')) continue;
  if (!files.has(key + '.md')) { collisions.push('缺文件：' + key); continue; }
  const m = key.match(/^《([^》]+)》-佚名（待著录）$/);
  if (!m) { collisions.push('命名不符：' + key); continue; }
  const author = String(v['朝代作者'] || '').trim();
  const suffix = PLACEHOLDER.test(author) || !author ? '佚名' : author;
  const newKey = `《${m[1]}》-${suffix}`;
  map.set(key, newKey);
}
for (const [oldK, newK] of map) {
  if (newK === oldK) collisions.push('目标同名：' + oldK);
  if (sources[newK]) collisions.push('目标键已存在：' + newK);
  if (files.has(newK + '.md')) collisions.push('目标文件已存在：' + newK);
  if (/[\/\\:*?"<>|]/.test(newK)) collisions.push('非法字符：' + newK);
  if (Buffer.byteLength(newK + '.md', 'utf8') > 240) collisions.push('文件名过长：' + newK);
}
if (collisions.length) {
  console.error('× 改名预检未过：');
  collisions.slice(0, 20).forEach((c) => console.error('  ' + c));
  process.exit(1);
}

const renamedToFuyi = [...map.values()].filter((k) => k.endsWith('-佚名')).length;
let refsUpdated = 0;
if (APPLY) {
  for (const [oldK, newK] of map) {
    renameSync(join(SRC, oldK + '.md'), join(SRC, newK + '.md'));
  }
  const out = {};
  for (const [key, v] of Object.entries(sources)) {
    if (Array.isArray(v['对应底本'])) {
      v['对应底本'] = v['对应底本'].map((r) => { const nk = map.get(r); if (nk) { refsUpdated++; return nk; } return r; });
    }
    out[map.get(key) || key] = v;
  }
  writeFileSync(join(ROOT, 'SOURCES.json'), JSON.stringify(out, null, 2) + '\n', 'utf8');
}

console.log(JSON.stringify({
  apply: APPLY,
  renamed: map.size,
  toAuthor: map.size - renamedToFuyi,
  toFuyi: renamedToFuyi,
  refsToUpdate: refsUpdated || [...Object.values(sources)].reduce((n, v) => n + (Array.isArray(v['对应底本']) ? v['对应底本'].filter((r) => map.has(r)).length : 0), 0),
}, null, 2));
