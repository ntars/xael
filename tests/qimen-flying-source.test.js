/**
 * tests/qimen-flying-source.test.js —— 第十三辑：奇门法窍全本飞盘条文 + 3 部作者回填 + 缺书检索记录
 */

import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { STAR_FLY, GATE_FLY, GATE_FLY_YIN, mysticGatesFlyingChart } from '../src/core/mystic-gates/flying-chart.js';
import { GODS } from '../src/core/mystic-gates/hour-chart.js';
import { mysticGatesPatternsOf } from '../src/core/mystic-gates/patterns.js';
import { mysticGatesFlyingText, mysticGatesHourText, mysticGatesPatternsText } from '../src/core/features/render/mystic-gates.js';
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

/* ---------- 2b. 奇门法窍·论直使/起时奇法 逐例对拍（含阴遁九星/八门校正） ---------- */
{
  ok(GATE_FLY_YIN.map((s) => s.replace('门', '')).join('') === '景生惊开杜伤死休', '论直使：阴遁八门序「景生惊开杜伤死休」8/8 与 GATE_FLY_YIN 相符');
  let date = null;
  for (let m = 1; m <= 12 && !date; m += 1) for (let d = 1; d <= 28 && !date; d += 1) {
    if (mysticGatesFlyingChart({ y: 2024, m, d, h: 0 }).干支.时 === '甲子') date = { m, d };
  }
  ok(!!date, '排飞盘：找到甲子时测试日');
  const hs = {};
  for (let h = 0; h < 24; h += 1) {
    const gz = mysticGatesFlyingChart({ y: 2024, m: date.m, d: date.d, h, 阴阳遁: '阳遁', 局数: 1 }).干支.时;
    if (['甲子', '乙丑', '丙寅'].includes(gz) && !(gz in hs)) hs[gz] = h;
  }
  eq(Object.keys(hs).sort().join(','), ['甲子', '乙丑', '丙寅'].sort().join(','), '排飞盘：甲子/乙丑/丙寅时齐备');
  const state = (yang, ju, gz) => {
    const r = mysticGatesFlyingChart({ y: 2024, m: date.m, d: date.d, h: hs[gz], 阴阳遁: yang ? '阳遁' : '阴遁', 局数: ju });
    return {
      doors: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((p) => (r.八门[p] ? r.八门[p].replace('门', '') : '中')).join(''),
      stars: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((p) => (r.天盘[p] || '').replace('天', '')).join(''),
    };
  };
  eq(state(true, 1, '甲子'), { doors: '休死伤杜中开惊生景', stars: '蓬芮冲辅禽心柱任英' }, '起时奇法：阳一局甲子时 八门/九星 全符');
  eq(state(true, 1, '乙丑'), { doors: '景休死伤中杜开惊生', stars: '芮冲辅禽心柱任英蓬' }, '起时奇法：阳一局乙丑时 八门/九星 全符（休2…杜6）');
  eq(state(true, 1, '丙寅'), { doors: '生景休死中伤杜开惊', stars: '冲辅禽心柱任英蓬芮' }, '起时奇法：阳一局丙寅时 八门/九星 全符（蓬8芮9）');
  eq(state(false, 9, '甲子'), { doors: '休死伤杜中开惊生景', stars: '蓬芮冲辅禽心柱任英' }, '起时奇法：阴九局甲子时 八门/九星 全符（景9…休1）');
  eq(state(false, 9, '乙丑'), { doors: '死伤杜开中惊生景休', stars: '英蓬芮冲辅禽心柱任' }, '起时奇法：阴九局乙丑时 八门/九星 全符（景8…开4）');
  eq(state(false, 9, '丙寅'), { doors: '伤杜开惊中生景休死', stars: '任英蓬芮冲辅禽心柱' }, '起时奇法：阴九局丙寅时 八门/九星 全符（英2任1）');
  ok(qmHan.includes('阳遁休死伤杜开惊生景顺飞八宫不入中五') && qmHan.includes('阴遁依景生惊开杜伤死休逆飞八宫不入中五'), '论直使：阳/阴八门飞宫序原文在库');
  ok(qmHan.includes('阳遁冬至上元一局以蓬星为值符休门为值使') && qmHan.includes('阴遁夏至上元九局以英星为直符景门为直使'), '起时奇法：阳一局/阴九局算例原文在库');
}

/* ---------- 2c. 奇门法窍·论八神 → 排奇门；论五不遇时/玉女守门/六仪击刑/奇墓/三奇游六仪 → 解奇门格局 ---------- */
{
  ok(qmHan.includes('八神者直符螣蛇太阴六合朱雀元武九地九天也'), '论八神：八神序原文在库');
  eq(GODS.join('、'), '值符、螣蛇、太阴、六合、朱雀、白虎、九地、九天', '排奇门：GODS 八神序（通行白虎本）');
  eq([GODS[1], GODS[2], GODS[3], GODS[4], GODS[6], GODS[7]].join(''), '螣蛇太阴六合朱雀九地九天', '论八神：排奇门 GODS 第 2/3/4/5/7/8 位 6/6 同文');
  ok(GODS[0] === '值符' && qmHan.includes('直符') && GODS[5] === '白虎' && qmHan.includes('元武'), '论八神：值符/直符异体、第五位白虎 vs 元武异说并存');
  ok(qmHan.includes('时干克日干如甲日庚午时'), '论五不遇时：时干克日干原文在库');
  ok(qmHan.includes('六丁守直使之门'), '论玉女守门：六丁守直使之门原文在库');
  ok(['甲子直符临三宫', '甲戌直符临二宫', '甲申直符临八宫', '甲午直符临九宫', '甲辰直符临四宫'].every((x) => qmHan.includes(x)), '论六仪击刑：五条原文在库');
  ok(qmHan.includes('乙奇入墓于坤未丙奇入墓于乾戌丁奇入墓于丑艮'), '论奇墓：乙坤未/丙乾戌/丁丑艮原文在库（丁奇艮八与本法丁六两说并存）');
  ok(qmHan.includes('六仪间于奇之中'), '论三奇游六仪：六仪间于奇之中原文在库');
  const p = mysticGatesPatternsOf({ y: 2024, m: 1, d: 1, h: 11 });
  ok((p.凶格 || []).some((x) => x.name === '五不遇时' && String(x.义).includes('时干庚克日干甲')), '解奇门格局：2024-01-01 午时 五不遇时 甲日庚午时 与原文相符');
  ok((p.吉格 || []).some((x) => x.name === '玉女守门' && String(x.义).includes('值使休门落7宫遇地盘丁奇')), '解奇门格局：2024-01-01 午时 玉女守门 值使落丁奇宫 与原文相符');
  const fH = FEATURES.find((x) => x.key === 'mystic-gates-hour');
  const fP = FEATURES.find((x) => x.key === 'mystic-gates-patterns');
  const fF = FEATURES.find((x) => x.key === 'mystic-gates-flying');
  ok(fH && fH.source.includes('《奇门法窍·论八神》'), '排奇门注册表出处含《奇门法窍·论八神》');
  ok(fP && ['论五不遇时', '论玉女守门', '论六仪击刑', '论奇墓', '论三奇游六仪'].every((c) => fP.source.includes(`《奇门法窍·${c}》`)), '解奇门格局注册表出处含奇门法窍论五不遇时/玉女/击刑/奇墓/三奇游六仪');
  ok(fF && ['论直使', '论八神', '论寄宫', '论中五', '起时奇法'].every((c) => fF.source.includes(`《奇门法窍·${c}》`)), '排飞盘注册表出处含奇门法窍论直使/八神/寄宫/中五/起时奇法');
  ok(mysticGatesHourText(ent).text.includes('奇门法窍·论八神') && mysticGatesHourText(ent).text.includes('元武'), '排奇门出料带《奇门法窍·论八神》参证与异说');
  ok(mysticGatesPatternsText(ent).text.includes('论五不遇时') && mysticGatesPatternsText(ent).text.includes('论奇墓'), '解奇门格局出料带奇门法窍论五不遇时/奇墓参证');
  const out = mysticGatesFlyingText(ent).text;
  ok(out.includes('论直使') && out.includes('起时奇法') && out.includes('阴遁九星/八门旧误已校正'), '排飞盘出料带论直使/起时奇法逐例对拍与校正声明');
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
