/**
 * tests/uncited-citations.test.js —— 第七辑：未被引用底本接入算法出处后的逐字对拍
 *
 * 覆盖 6 部原被引为 0 的已入藏底本：
 *   《大六壬指南》《毕法赋》《奇门法窍》《遁甲符应经》《鬼谷子神奇相法全书》《断易天机》
 * 断言：引文逐字在底本正文命中；能对拍的规则逐条对拍全符（寄宫 10、月将 12、
 *   毕法 100 法、九星本宫 9、六仪击刑 3 例、六亲取用 5 条）。
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { STEM_LODGING, YUEJIANG, JIANG_NAME } from '../src/core/six-ren/tables.js';
import { BIFA } from '../src/core/six-ren/bifa.js';
import { STAR_HOME } from '../src/core/mystic-gates/hour-chart.js';
import { mysticGatesPatternsOf } from '../src/core/mystic-gates/patterns.js';
import { qinOf } from '../src/core/six-lines/tables.js';
import { FEATURES } from '../src/core/features/registry.js';
import { sixRenText, sixRenBifaText, mysticGatesHourText, mysticGatesPatternsText } from '../src/core/features/render/mystic-gates.js';
import { sixLinesText } from '../src/core/features/render/six-lines.js';
import { xiangsText } from '../src/core/features/render/independent.js';
import { FIVE_WX_FORM } from '../src/core/xiangs/index.js';

let pass = 0, fail = 0;
function eq(actual, expected, label) {
  const a = typeof actual === 'object' ? JSON.stringify(actual) : actual;
  const e = typeof expected === 'object' ? JSON.stringify(expected) : expected;
  if (a === e) pass += 1; else { fail += 1; console.error(`✗ ${label}: 期望 ${e}，实际 ${a}`); }
}
function ok(cond, label) { if (cond) pass += 1; else { fail += 1; console.error(`✗ ${label}`); } }

const DIR = new URL('../refs-texts/', import.meta.url);
const files = readdirSync(DIR);
const readBook = (title) => {
  const f = files.find((x) => x.startsWith(`《${title}》-`));
  if (!f) throw new Error('missing book ' + title);
  const raw = readFileSync(join(fileURLToPath(DIR), f), 'utf8');
  const i = raw.indexOf('\n---');
  const body = i < 0 ? raw : raw.slice(raw.indexOf('\n', i + 1) + 1);
  return { file: f, raw, body, flat: raw.replace(/\s+/g, '') };
};
const ent = { date: { year: 2024, month: 2, day: 10 }, time: { hour: 12 }, gender: 'male' };

/* ---------- 1. 《大六壬指南》→ 排六壬 ---------- */
{
  const { body, flat } = readBook('大六壬指南');
  // 天干寄宫 10/10
  const stemMap = {};
  for (const m of body.matchAll(/([甲乙丙丁戊己庚辛壬癸]+)课在(.)/g)) {
    for (const ch of m[1]) stemMap[ch] = m[2];
  }
  const Z = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
  const stems = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  let stemDiff = 0;
  stems.forEach((g, i) => { if (Z.indexOf(stemMap[g]) !== STEM_LODGING[i]) stemDiff += 1; });
  eq(Object.keys(stemMap).length, 10, '大六壬指南：天干寄宫十字齐全');
  eq(stemDiff, 0, '大六壬指南：天干寄宫 10/10 与 STEM_LODGING 相符');
  // 十二月将 12/12
  const zhiIdx = Object.fromEntries(Z.map((z, i) => [z, i]));
  const re = /(正月|二月|三月|四月|五月|六月|七月|八月|九月|十月|十一月|十二月)(雨水|春分|谷雨|小满|夏至|大暑|处暑|秋分|霜降|小雪|冬至|大寒)后.*?入(.)宫，乃(.+?)将也/g;
  const rows = [...body.matchAll(re)].map((m) => ({ term: m[2], zhi: zhiIdx[m[3]], name: m[4] }));
  eq(rows.length, 12, '大六壬指南：十二月将十二条齐全');
  eq(rows.filter((r) => YUEJIANG[r.term] !== r.zhi || !JIANG_NAME[r.zhi].startsWith(r.name)).length, 0, '大六壬指南：十二月将 12/12 与 YUEJIANG 相符');
  ok(['贼克', '比用', '涉害', '遥克', '昴星', '别责', '八专', '伏吟', '反吟'].every((k) => flat.includes(k)), '大六壬指南：九宗门名目俱见');
  const out = sixRenText(ent).text;
  ok(out.includes('大六壬心印赋') && out.includes('10/10') && out.includes('12/12'), '排六壬出料带《大六壬指南·大六壬心印赋》对拍说明');
  const f = FEATURES.find((x) => x.key === 'six-ren');
  ok(f && f.source.includes('《大六壬指南·大六壬心印赋》'), '排六壬注册表出处含《大六壬指南·大六壬心印赋》');
}

/* ---------- 2. 《毕法赋》→ 解毕法（整书 + 100 法逐条对拍） ---------- */
{
  const { body } = readBook('毕法赋');
  const hs = [...body.matchAll(/^### (第\d+法 .+)$/gm)].map((m) => m[1].replace(/^第\d+法 /, ''));
  eq(hs.length, 100, '毕法赋：一百法标题齐全');
  let miss = 0;
  for (const [, name] of BIFA) if (!hs.includes(name)) miss += 1;
  eq(miss, 0, '毕法赋：100 法标题与 BIFA 逐条同名 100/100');
  const out = sixRenBifaText(ent).text;
  ok(out.includes('《毕法赋》') && out.includes('100/100'), '解毕法出料带《毕法赋》100/100 对拍说明');
  const f = FEATURES.find((x) => x.key === 'six-ren-bifa');
  ok(f && f.source.includes('《毕法赋》'), '解毕法注册表出处含《毕法赋》');
}

/* ---------- 3. 《奇门法窍》→ 排奇门 / 解奇门格局 ---------- */
{
  const { body } = readBook('奇门法窍');
  const han = body.replace(/[^\u3400-\u4dbf\u4e00-\u9fff]/g, '');
  const has = (q) => han.includes(q.replace(/[^\u3400-\u4dbf\u4e00-\u9fff]/g, ''));
  ok(has('直符者，系用时之旬甲') && has('直使者，八门也，盖门逐符行'), '奇门法窍：直符随时干、值使逐宫原文在库');
  const jx = ['甲子临三宫', '甲戌临二宫', '甲申临八宫', '甲午临九宫', '甲辰临四宫', '甲寅临四宫'];
  ok(jx.every((x) => has(x)), '奇门法窍：六仪击刑六条原文在库');
  ok(has('乙奇临二宫为入墓') && has('丙奇临六宫为入墓') && has('丁奇临八宫为入墓'), '奇门法窍：三奇入墓乙二/丙六/丁八原文在库');
  // 六仪击刑对拍 3 例：己2 / 癸4 / 辛9
  const cases = [[1, 1, 0, '己', 2], [1, 1, 2, '癸', 4], [1, 1, 4, '辛', 9]];
  let jxOk = 0;
  for (const [m, d, h, gan, gong] of cases) {
    const r = mysticGatesPatternsOf({ y: 2024, m, d, h });
    const hit = (r.凶格 || []).find((x) => x.name === '六仪击刑' && x.宫 === gong && String(x.义 || '').includes(`天盘${gan}加${gong}宫`));
    if (hit) jxOk += 1;
  }
  eq(jxOk, 3, '奇门法窍：六仪击刑 3 例与格局模块落宫相符（己2/癸4/辛9）');
  const hOut = mysticGatesHourText(ent).text;
  ok(hOut.includes('奇门法窍·烟波钓叟赋注释'), '排奇门出料带《奇门法窍·烟波钓叟赋注释》参证');
  const pOut = mysticGatesPatternsText(ent).text;
  ok(pOut.includes('奇门法窍·烟波钓叟赋注释') && pOut.includes('6/6') && pOut.includes('两说并存'), '解奇门格局出料带《奇门法窍》击刑对拍与三奇入墓两说');
  const f1 = FEATURES.find((x) => x.key === 'mystic-gates-hour');
  const f2 = FEATURES.find((x) => x.key === 'mystic-gates-patterns');
  ok(f1 && f1.source.includes('《奇门法窍·烟波钓叟赋注释》'), '排奇门注册表出处含《奇门法窍·烟波钓叟赋注释》');
  ok(f2 && f2.source.includes('《奇门法窍·烟波钓叟赋注释》'), '解奇门格局注册表出处含《奇门法窍·烟波钓叟赋注释》');
}

/* ---------- 4. 《遁甲符应经》→ 排奇门（九星本宫 9/9 对拍） ---------- */
{
  const { body } = readBook('遁甲符应经');
  const line = (body.match(/天蓬主一[宫官][^\n]*/) || [''])[0];
  const num = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
  const got = {};
  for (const m of line.matchAll(/(天[蓬芮冲辅禽心柱任英])主([一二三四五六七八九])[宫官]/g)) got[m[1]] = num[m[2]];
  eq(Object.keys(got).length, 9, '遁甲符应经：九星所值宫九条齐全（官/宫讹字兼容）');
  let diff = 0;
  for (const [star, gong] of Object.entries(STAR_HOME)) if (got[star] !== gong) diff += 1;
  eq(diff, 0, '遁甲符应经：九星本宫 9/9 与 STAR_HOME 相符');
  const f = FEATURES.find((x) => x.key === 'mystic-gates-hour');
  ok(f && f.source.includes('《遁甲符应经·九星所值宫第三》'), '排奇门注册表出处含《遁甲符应经·九星所值宫第三》');
}

/* ---------- 5. 《鬼谷子神奇相法全书》→ 查相法 ---------- */
{
  const { body, flat } = readBook('鬼谷子神奇相法全书');
  ok(flat.includes('纯阳相法入门第一'), '鬼谷子相法：纯阳相法入门第一在库');
  const forms = ['金形方正色洁白', '木形瘦直骨节坚', '水形圆厚重而黑', '火形丰锐赤焦燥', '土形敦厚色黄光'];
  ok(forms.every((x) => flat.includes(x)), '鬼谷子相法：五形条文五条齐全');
  ok(flat.includes('三停者，有身上三停，有面上三停') && flat.includes('五岳四渎定高深'), '鬼谷子相法：三停、五岳四渎条文在库');
  eq(Object.keys(FIVE_WX_FORM).length, 5, '相法模块五行局五形齐全');
  const out = xiangsText(ent).text;
  ok(out.includes('鬼谷子神奇相法全书·纯阳相法入门第一'), '查相法出料带《鬼谷子神奇相法全书》参证');
  const f = FEATURES.find((x) => x.key === 'xiangs');
  ok(f && f.source.includes('《鬼谷子神奇相法全书·纯阳相法入门第一》'), '查相法注册表出处含《鬼谷子神奇相法全书·纯阳相法入门第一》');
}

/* ---------- 6. 《断易天机》→ 排六爻 ---------- */
{
  const { body, flat } = readBook('断易天机');
  ok(flat.includes('易卦发蒙歌'), '断易天机：易卦发蒙歌在库');
  ok(flat.includes('我生为子孙，生我为父母，我克者为财') && flat.includes('克我者为鬼') && flat.includes('比和为兄弟'), '断易天机：六亲取用歌诀在库');
  ok(['青龙', '白虎', '朱雀', '玄武', '螣蛇', '勾陈'].every((x) => flat.includes(x)), '断易天机：六神名目俱见');
  const wx = ['木', '火', '土', '金', '水'];
  const expect = { 兄弟: 0, 子孙: 1, 妻财: 2, 官鬼: 3, 父母: 4 };
  // 以宫五行为「我」：同我兄弟、我生子孙、我克妻财、克我官鬼、生我父母
  const sheng = { 木: '火', 火: '土', 土: '金', 金: '水', 水: '木' };
  const ke = { 木: '土', 火: '金', 土: '水', 金: '木', 水: '火' };
  const shengWo = { 木: '水', 火: '木', 土: '火', 金: '土', 水: '金' };
  let qinDiff = 0;
  for (const gong of wx) {
    const cases = [[gong, '兄弟'], [sheng[gong], '子孙'], [ke[gong], '妻财'], [shengWo[gong], '父母'], [Object.keys(ke).find((k) => ke[k] === gong), '官鬼']];
    for (const [yw, want] of cases) if (qinOf(yw, gong) !== want) qinDiff += 1;
  }
  eq(qinDiff, 0, '断易天机：六亲取用 25 例与 qinOf 相符（同我兄弟/我生子孙/我克妻财/生我父母/克我官鬼）');
  const out = sixLinesText(ent, '六爻').text;
  ok(out.includes('断易天机·易卦发蒙歌'), '排六爻出料带《断易天机·易卦发蒙歌》参证');
  const f = FEATURES.find((x) => x.key === 'six-lines');
  ok(f && f.source.includes('《断易天机·易卦发蒙歌》'), '排六爻注册表出处含《断易天机·易卦发蒙歌》');
}

/* ---------- 7. 覆盖变化：六部原零引用底本现均被引用 ---------- */
{
  const cited = ['大六壬指南', '毕法赋', '奇门法窍', '遁甲符应经', '鬼谷子神奇相法全书', '断易天机'];
  const srcs = FEATURES.map((f) => f.source || '').join('\n');
  for (const t of cited) ok(srcs.includes(`《${t}`), `注册表已引用《${t}》`);
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('uncited-citations.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
