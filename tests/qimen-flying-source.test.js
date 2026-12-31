/**
 * tests/qimen-flying-source.test.js —— 第十三辑：奇门法窍全本飞盘条文 + 3 部作者回填 + 缺书检索记录
 */

import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { STAR_FLY, GATE_FLY, mysticGatesFlyingChart } from '../src/core/mystic-gates/flying-chart.js';
import { mysticGatesFlyingText } from '../src/core/features/render/mystic-gates.js';
import { FEATURES } from '../src/core/features/registry.js';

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
const readRaw = (file) => readFileSync(join(dir, file), 'utf8');
const bodyOf = (raw) => { const i = raw.indexOf('\n---'); return i < 0 ? raw : raw.slice(raw.indexOf('\n', i + 1) + 1); };
const hanOf = (s) => s.replace(/[^\u3400-\u4dbf\u4e00-\u9fff]/g, '');
const SOURCES = JSON.parse(readFileSync(new URL('../SOURCES.json', import.meta.url), 'utf8'));
const qmKey = '《奇门法窍》-清·孟樨氏';
const lrKey = '《六壬寻源》-清·张纯照';
const lzKey = '《吕祖年谱海山奇遇》-清·火西月';
const ent = { date: { year: 2024, month: 12, day: 21 }, time: { hour: 12 } };

/* ---------- 1. 奇门法窍全本：来源、作者、无点 ---------- */
const qmFile = '《奇门法窍》-清·孟樨氏.md';
const qmRaw = readRaw(qmFile);
const qmBody = bodyOf(qmRaw);
const qmHan = hanOf(qmBody);
{
  ok(files.includes(qmFile) && !files.includes('《奇门法窍》-佚名.md'), '奇门法窍：已更名为清·孟樨氏本，旧佚名文件不存在');
  ok(qmRaw.includes('- 朝代作者：清·孟樨氏') && qmRaw.includes('- 著录依据：长白棠荫山房孟樨氏增注'), '奇门法窍：朝代作者/著录依据已回填');
  ok(qmRaw.includes('全本，**未精校**') && qmRaw.includes('获取日期：2026-12-31') && qmRaw.includes('公有领域'), '奇门法窍：全本/获取日期/公版依据已著录');
  ok(qmRaw.includes('底本原无标点（殆知阁转录所加现代标点不取）') && qmRaw.includes('仅删现代标点与空白'), '奇门法窍：明示不取现代标点');
  ok(qmHan.includes('长白棠荫山房孟樨氏增注') && qmHan.includes('论飞宫') && qmHan.includes('论阴阳局法'), '奇门法窍：著录依据与论飞宫/论阴阳局法正文在库');
  const content = qmBody.trimStart().replace(/^## 目录[\s\S]*?\n---\n/, '').replace(/（完）\s*$/, '');
  ok(!/[，。；：？！、“”‘’《》〈〉（）()?!]/.test(content), '奇门法窍：全本正文无现代标点（仅目录/（完）标记除外）');
  ok(qmHan.length > 80000, '奇门法窍：全本正文汉字 > 80000（实 ' + qmHan.length + '）');
  eq(SOURCES[qmKey] && SOURCES[qmKey]['朝代作者'], '清·孟樨氏', 'SOURCES：奇门法窍朝代作者同步');
  eq(SOURCES[qmKey] && SOURCES[qmKey]['著录依据'], '长白棠荫山房孟樨氏增注', 'SOURCES：奇门法窍著录依据同步');
}

/* ---------- 2. 奇门法窍·论飞宫/论阴阳局法 → 排飞盘逐条对拍 ---------- */
{
  ok(qmHan.includes('蓬芮冲辅禽心柱任英'), '论飞宫：九星飞序原文在库');
  ok(qmHan.includes('休死伤杜开惊生景'), '论飞宫：八门飞序原文在库');
  ok(qmHan.includes('生成之数顺则始一而终于九逆则始九而终于一'), '论飞宫：始一终九/始九终一原文在库');
  ok(qmHan.includes('以阳局自坎一顺进坤二至离九阴局自离九逆退艮八至坎一'), '论阴阳局法：阳顺阴逆地盘起例原文在库');
  ok(qmHan.includes('戊己庚辛壬癸丁丙乙'), '论阴阳局法：奇仪次序原文在库');
  eq(STAR_FLY.map((s) => s.replace('天', '')).join(''), '蓬芮冲辅禽心柱任英', '排飞盘：STAR_FLY 9/9 与论飞宫九星序相符');
  eq(GATE_FLY.map((s) => s.replace('门', '')).join(''), '休死伤杜开惊生景', '排飞盘：GATE_FLY 8/8 与论飞宫八门序相符');
  const y1 = mysticGatesFlyingChart({ y: 2024, m: 12, d: 21, h: 12, 阴阳遁: '阳遁', 局数: 1 });
  const yin9 = mysticGatesFlyingChart({ y: 2024, m: 12, d: 21, h: 12, 阴阳遁: '阴遁', 局数: 9 });
  eq([1, 2, 3, 4, 5, 6, 7, 8, 9].map((p) => y1.地盘[p]).join(''), '戊己庚辛壬癸丁丙乙', '排飞盘：阳遁一局地盘奇仪 9/9 与论阴阳局法相符');
  eq([9, 8, 7, 6, 5, 4, 3, 2, 1].map((p) => yin9.地盘[p]).join(''), '戊己庚辛壬癸丁丙乙', '排飞盘：阴遁九局地盘奇仪 9/9 与论阴阳局法相符');
  const c5 = y1.cells.find((x) => x.宫 === 5);
  eq([STAR_FLY[4], c5.门, y1.地盘[5]], ['天禽', '中宫无门', '壬'], '排飞盘：中五保留不寄、天禽本位单列、中宫无门');
  ok(qmHan.includes('中寄于坤一宫而有二曜是背天之道'), '论飞宫：批评中寄坤原文在库');
  ok(qmHan.includes('其中五属土无卦气之所属寄居于坤'), '论中五：寄坤异说原文在库（并存不合并）');
}

/* ---------- 3. 3 部作者回填（六壬寻源/奇门法窍/吕祖年谱海山奇遇） ---------- */
{
  const lrFile = '《六壬寻源》-清·张纯照.md';
  const lrRaw = readRaw(lrFile);
  const lrHan = hanOf(bodyOf(lrRaw));
  ok(files.includes(lrFile) && !files.includes('《六壬寻源》-佚名.md'), '六壬寻源：已更名清·张纯照本');
  ok(lrRaw.includes('- 朝代作者：清·张纯照') && lrRaw.includes('- 著录依据：嘉庆十五年岁次庚午仲冬秀水张纯照谨识'), '六壬寻源：朝代作者/著录依据已回填');
  ok(lrHan.includes('嘉庆十五年岁次庚午仲冬秀水张纯照谨识'), '六壬寻源：序跋署名在正文可回查');
  eq(SOURCES[lrKey] && SOURCES[lrKey]['朝代作者'], '清·张纯照', 'SOURCES：六壬寻源朝代作者同步');
  const lzFile = '《吕祖年谱海山奇遇》-清·火西月.md';
  const lzRaw = readRaw(lzFile);
  const lzHan = hanOf(bodyOf(lzRaw));
  ok(files.includes(lzFile) && !files.includes('《吕祖年谱海山奇遇》-佚名.md'), '吕祖年谱：已更名清·火西月本');
  ok(lzRaw.includes('- 朝代作者：清·火西月') && lzRaw.includes('- 著录依据：海山奇遇卷之一清江上弟子火西月述'), '吕祖年谱：朝代作者/著录依据已回填');
  ok(lzHan.includes('海山奇遇卷之一清江上弟子火西月述'), '吕祖年谱：卷端署名在正文可回查');
  eq(SOURCES[lzKey] && SOURCES[lzKey]['朝代作者'], '清·火西月', 'SOURCES：吕祖年谱朝代作者同步');
  eq([SOURCES[qmKey].状态, SOURCES[lrKey].状态, SOURCES[lzKey].状态], ['ready', 'ready', 'ready'], 'SOURCES：3 部回填底本均为 ready');
}

/* ---------- 4. 缺书检索结论与 8A.10 升档 ---------- */
{
  eq([SOURCES['8A.10 奇门飞盘专篇（底本待补）'].状态, SOURCES['8A.10 奇门飞盘专篇（底本待补）'].分级], ['已入藏', 'B'], '8A.10 奇门飞盘专篇：已入藏并定 B（奇门法窍全本论飞宫/论阴阳局法）');
  ok(SOURCES['8A.10 奇门飞盘专篇（底本待补）']['对应底本'].includes('《奇门法窍》-清·孟樨氏'), '8A.10：对应底本指向《奇门法窍》-清·孟樨氏');
  eq([SOURCES['8A.9 奇门刻家专篇（底本待补）'].状态, SOURCES['8A.9 奇门刻家专篇（底本待补）'].分级], ['库外（C 档）', 'C'], '8A.9 奇门刻家专篇：仍不可得，维持 C');
  ok(SOURCES['8A.9 奇门刻家专篇（底本待补）']['核实依据'].includes('第十三辑复查（2026-12-31）'), '8A.9：已记明第十三辑检索来源与不可得原因');
  for (const k of ['3D.6 八宅明镜', '6.17 鳌头通书（逐日宜忌）', '6.18 象吉通书（逐日宜忌）']) {
    eq(SOURCES[k].状态, '库外（C 档）', k + '：仍不可得，维持 C');
    ok(SOURCES[k]['核实依据'].includes('第十三辑复查（2026-12-31）'), k + '：已记明第十三辑检索来源');
  }
  ok(SOURCES['8B.9 六壬寻原 / 存验 / 全璧']['对应底本'].includes('《六壬寻源》-清·张纯照'), '8B.9：对应底本引用同步新文件名');
}

/* ---------- 5. 注册表出处与出料 ---------- */
{
  const f = FEATURES.find((x) => x.key === 'mystic-gates-flying');
  ok(f && f.source.includes('《奇门法窍·论飞宫》') && f.source.includes('《奇门法窍·论阴阳局法》'), '排飞盘注册表出处含《奇门法窍》论飞宫/论阴阳局法');
  const out = mysticGatesFlyingText(ent).text;
  ok(out.includes('奇门法窍·论飞宫') && out.includes('18/18') && out.includes('异说并存'), '排飞盘出料带《奇门法窍》对拍与论中五异说声明');
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('qimen-flying-source.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
