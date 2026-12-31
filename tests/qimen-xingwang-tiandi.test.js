/**
 * tests/qimen-xingwang-tiandi.test.js —— 第二十辑：
 * ①《奇门法窍·烟波钓叟赋注释》九星旺相休囚废月令表（异说，与宝鉴表并存不合并）
 * ②《奇门法窍·论星生旺吉凶/论总发天机》天地盘干生克五类（与十干克应并行不替代）
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import {
  QIFA_STAR_SEASON, qifaStarSeasonOf, starSeasonOf,
} from '../src/core/mystic-gates/star-states.js';
import {
  TIAN_DI_REL_TEXT, tianDiGanRelationOf, mysticGatesPatternsOf,
} from '../src/core/mystic-gates/patterns.js';
import { FEATURES } from '../src/core/features/registry.js';
import { mysticGatesHourText, mysticGatesPatternsText } from '../src/core/features/render/mystic-gates.js';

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
const ZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

/* ---------- 1. 九星旺相休囚废月令表（法窍异说） ---------- */
{
  const exp = {
    水: { 旺: ['亥', '子'], 相: ['寅', '卯'], 废: ['申', '酉'], 休: ['巳', '午'], 囚: ['辰', '戌', '丑', '未'] },
    火: { 旺: ['巳', '午'], 相: ['辰', '戌', '丑', '未'], 废: ['寅', '卯'], 休: ['申', '酉'], 囚: ['亥', '子'] },
    木: { 旺: ['寅', '卯'], 相: ['巳', '午'], 废: ['亥', '子'], 休: ['辰', '戌', '丑', '未'], 囚: ['申', '酉'] },
    金: { 旺: ['申', '酉'], 相: ['亥', '子'], 废: ['辰', '戌', '丑', '未'], 休: ['寅', '卯'], 囚: ['巳', '午'] },
    土: { 旺: ['辰', '戌', '丑', '未'], 相: ['申', '酉'], 废: ['巳', '午'], 休: ['亥', '子'], 囚: ['寅', '卯'] },
  };
  const sortObj = (o) => Object.fromEntries(Object.keys(o).sort().map((k) => [k, [...o[k]].sort()]));
  for (const wx of Object.keys(exp)) eq(sortObj(QIFA_STAR_SEASON[wx]), sortObj(exp[wx]), `九星法窍表：${wx} 五气mapping与原文相符`);
  let bad = 0;
  for (const wx of Object.keys(exp)) {
    for (const z of ZHI) {
      const hits = ['旺', '相', '废', '休', '囚'].filter((q) => exp[wx][q].includes(z));
      if (hits.length !== 1) bad += 1;
      if (qifaStarSeasonOf(wx, z).气 !== hits[0]) bad += 1;
    }
  }
  eq(bad, 0, '九星法窍表：5 行 × 12 月 = 60/60 全分区无重无漏');
  eq([qifaStarSeasonOf('天蓬', '亥').气, qifaStarSeasonOf('天蓬', '寅').气, qifaStarSeasonOf('天蓬', '申').气, qifaStarSeasonOf('天蓬', '午').气, qifaStarSeasonOf('天蓬', '辰').气], ['旺', '相', '废', '休', '囚'], '天蓬水星：旺亥子/相寅卯/废申酉/休巳午/囚辰戌丑未');
  eq([qifaStarSeasonOf('天英', '辰').气, qifaStarSeasonOf('天冲', '巳').气, qifaStarSeasonOf('天心', '辰').气, qifaStarSeasonOf('天芮', '申').气, qifaStarSeasonOf('天禽', '戌').气], ['相', '相', '废', '相', '旺'], '法窍九星表：火土木金土五组举例对拍');
  eq([starSeasonOf('水', '寅').气, starSeasonOf('水', '亥').气], ['旺', '相'], '宝鉴表现状：水星寅旺/亥相（本法现行口径不变）');
  eq([qifaStarSeasonOf('水', '寅').气, qifaStarSeasonOf('水', '亥').气], ['相', '旺'], '异说并存：法窍表水星寅相/亥旺，与宝鉴表旺相互换不合并');
  ok(qmHan.includes('与我同行即为旺我生之月诚为相废于父母休于财囚于鬼兮真不妄'), '烟波钓叟赋注释：九星旺相休囚歌诀原文在库');
  ok(qmHan.includes('天蓬水星旺于亥子月水同类也相于寅卯月水生木也'), '烟波钓叟赋注释：天蓬水星月令释文在库');
  const outH = mysticGatesHourText(ent).text;
  ok(outH.includes('九星旺相两说并列') && outH.includes('宝鉴「') && outH.includes('法窍「') && outH.includes('两说并存不合并') && outH.includes('《奇门宝鉴·释气应》') && outH.includes('《奇门法窍·烟波钓叟赋注释》'), '排奇门出料：九星宝鉴/法窍两说并列与出处口径');
}

/* ---------- 2. 天地盘干生克五类（与十干克应并行不替代） ---------- */
{
  eq(Object.keys(TIAN_DI_REL_TEXT).sort().join(','), ['天地比和', '天生地', '天克地', '地克天', '地生天'].sort().join(','), '天地盘干生克：五类关系齐备');
  ok(Object.values(TIAN_DI_REL_TEXT).every((x) => x.主客 && x.义 && x.义.includes('奇门法窍')), '天地盘干生克：五类均有主客/原文条件/出处');
  const STEMS = '甲乙丙丁戊己庚辛壬癸';
  const cnt = { 天克地: 0, 地克天: 0, 天生地: 0, 地生天: 0, 天地比和: 0 };
  for (const tg of STEMS) for (const dg of STEMS) { const r = tianDiGanRelationOf(tg, dg); if (r) cnt[r.关系] += 1; }
  eq(cnt, { 天克地: 20, 地克天: 20, 天生地: 20, 地生天: 20, 天地比和: 20 }, '天地盘干生克：10×10=100 组合计数 20/20/20/20/20 全分区');
  const rx = (tg, dg) => { const r = tianDiGanRelationOf(tg, dg); return [r.关系, r.主客]; };
  eq(rx('庚', '甲'), ['天克地', '利为客'], '庚加甲：天盘庚金克地盘甲木→天克地/利为客');
  eq(rx('甲', '庚'), ['地克天', '利为主'], '甲加庚：地盘庚金克天盘甲木→地克天/利为主');
  eq(rx('甲', '丙'), ['天生地', '利为主'], '甲加丙：天盘甲木生地盘丙火→天生地/利为主');
  eq(rx('丙', '甲'), ['地生天', '利为客'], '丙加甲：地盘甲木生天盘丙火→地生天/利为客');
  eq(rx('甲', '乙'), ['天地比和', '主客皆利'], '甲加乙：天地盘同木→天地比和/主客皆利');
  const r = mysticGatesPatternsOf({ y: 2024, m: 1, d: 1, h: 1 });
  eq(r.天地盘生克.length, 8, '天地盘生克：实际盘八宫各 1 项（8/8）');
  ok(r.天地盘生克.every((x) => ['天克地', '地克天', '天生地', '地生天', '天地比和'].includes(x.关系)), '天地盘生克：实际盘关系名均属五类');
  ok(r.天地盘生克.every((x) => String(x.义).includes('论总发天机') && String(x.义).includes('奇门法窍')), '天地盘生克：逐宫带原文条件与出处');
  const outP = mysticGatesPatternsText(ent).text;
  ok(outP.includes('天地盘干生克（与十干克应并行不替代）') && outP.includes('不自动判吉凶轻重') && outP.includes('论星生旺吉凶') && outP.includes('论总发天机'), '解奇门格局出料：单列天地盘干生克、原文条件与出处');
  const fP = FEATURES.find((x) => x.key === 'mystic-gates-patterns');
  ok(fP && fP.source.includes('《奇门法窍·论星生旺吉凶》') && fP.source.includes('《奇门法窍·论总发天机》'), '解奇门格局注册表出处含论星生旺吉凶/论总发天机');
  ok(String(r.缺口 || '').includes('天地盘干生克') && String(r.缺口 || '').includes('星克星') && String(r.缺口 || '').includes('论日时主客') && String(r.缺口 || '').includes('旺相休囚'), '缺口：天地盘干生克已收；星克星/日时主客/旺相深层未实现并记');
}

/* ---------- 3. 原则性断法原文在库（未实现/不臆推） ---------- */
{
  ok(qmHan.includes('如上克下者利为客下克上利为主上生下利主下生上利客上下比合主客皆利'), '论星生旺吉凶：上下五类生克利主客原文在库');
  ok(qmHan.includes('天盘星克地盘星凡谋为一切等事多是非惊忧不免若地盘星克天盘星是为有力我克者休有始无终为主百战百胜'), '论天地盘生克：天盘星克地盘星原则原文在库（星克星未实现）');
  ok(qmHan.includes('凡占事先以日主为己身次以时支为用事'), '论日时主客：以日主/时支分主客原则原文在库（未实现）');
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('qimen-xingwang-tiandi.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
