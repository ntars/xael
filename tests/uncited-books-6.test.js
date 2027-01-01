/**
 * tests/uncited-books-6.test.js —— 第二十五辑：零引用底本接入（五）后的逐字对拍
 *
 * 覆盖 2 部原被引为 0 的已入藏六壬底本：
 *   《壬归》→ 排六壬（应期：末传是应期，用为岁/月/日/时建取期）
 *   《六壬存验》→ 排六壬（六壬式诀：月将表 12/12、阴阳贵人 10/10、十二将序 12/12）
 * 另复核 SOURCES.json 8B.1 大六壬洞灵心镜仍维持「待核实」并写明查证路径。
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { FEATURES } from '../src/core/features/registry.js';
import { sixRenChart } from '../src/core/six-ren/chart.js';
import { yingqiOf } from '../src/core/six-ren/detail.js';
import { JIANG, guirenIdx } from '../src/core/six-ren/heavenly-generals.js';
import { YUEJIANG, JIANG_NAME } from '../src/core/six-ren/tables.js';
import { sixRenText } from '../src/core/features/render/mystic-gates.js';
import { TIANYI } from '../src/core/tianyi/index.js';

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
  return { file: f, raw, body };
};
const GANS = '甲乙丙丁戊己庚辛壬癸';
const ZHIS = '子丑寅卯辰巳午未申酉戌亥';

/* ---------- 1. 《壬归》→ 排六壬（应期） ---------- */
{
  const { body } = readBook('壬归');
  ok(body.includes('占例第二'), '壬归：占例第二篇名在库');
  ok(body.includes('迟速之应，决于三传，传不逢财，惟用是责'), '壬归：应期总纲原文在库');
  ok(body.includes('末传是应期'), '壬归：「末传是应期」原文在库');
  ok(body.includes('用为岁建，则从岁取期'), '壬归：用为岁建则从岁取期原文在库');
  ok(body.includes('用为月建，则从月取期'), '壬归：用为月建则从月取期原文在库');
  ok(body.includes('日时亦然'), '壬归：日时亦然原文在库');

  // 应期规则逐条对拍：期取末传，粒度取发用所临四建
  eq(yingqiOf(['子', '丑', '寅'], { 年支: '子' }).粒度, '岁', '壬归：发用临岁建取岁期');
  eq(yingqiOf(['子', '丑', '寅'], { 月支: '子' }).粒度, '月', '壬归：发用临月建取月期');
  eq(yingqiOf(['子', '丑', '寅'], { 日支: '子' }).粒度, '日', '壬归：发用临日建取日期');
  eq(yingqiOf(['子', '丑', '寅'], { 时支: '子' }).粒度, '时', '壬归：发用临时建取时期');
  eq(yingqiOf(['子', '丑', '寅'], { 年支: '巳', 月支: '巳', 日支: '巳', 时支: '巳' }).粒度, '未定', '壬归：发用不临四建则粒度未定');
  eq(yingqiOf(['子', '丑', '寅'], { 年支: '子' }).期, '寅', '壬归：应期之支取末传（初传临建，期在末传）');

  // 实际盘例对拍
  const c1 = sixRenChart({ y: 2024, m: 2, d: 10, h: 12 });
  eq(c1.三传.map((x) => x.支).join(''), '寅申寅', '壬归：2024-02-10 12时三传寅申寅');
  eq(c1.应期.期, '寅', '壬归：2024-02-10 12时应期取末传寅');
  eq(c1.应期.粒度, '月', '壬归：2024-02-10 12时发用寅临月建（寅月）→取月期');
  ok(c1.应期.note.includes('壬归') && c1.应期.note.includes('末传是应期'), '壬归：应期出料注明《壬归》「末传是应期」');
  // 第二十六辑校正六壬贼克法后，2025-04-25 3时三传为寅酉辰（发用寅临时建→取时期、应于末传辰）
  const c2 = sixRenChart({ y: 2025, m: 4, d: 25, h: 3 });
  eq(c2.三传.map((x) => x.支).join(''), '寅酉辰', '壬归：2025-04-25 3时三传寅酉辰（第二十六辑校正贼克法后）');
  eq(c2.应期.期, '辰', '壬归：2025-04-25 3时应期取末传辰');
  eq(c2.应期.粒度, '时', '壬归：2025-04-25 3时发用寅临时建→取时期');

  const out = sixRenText({ date: { year: 2024, month: 2, day: 10 }, time: { hour: 12 }, gender: 'male' }).text;
  ok(out.includes('应期：寅') && out.includes('《壬归·占例第二》'), '排六壬出料应期行带《壬归·占例第二》出处');
  ok(out.includes('末传是应期'), '排六壬出料引《壬归》「末传是应期」');
  const f = FEATURES.find((x) => x.key === 'six-ren');
  ok(f && f.source.includes('《壬归·占例第二》'), '排六壬注册表出处含《壬归·占例第二》');
}

/* ---------- 2. 《六壬存验》→ 排六壬（六壬式诀：月将/贵人/十二将） ---------- */
{
  const { body } = readBook('六壬存验');
  const flat = body.replace(/\s+/g, '');
  ok(flat.includes('六壬式诀'), '六壬存验：六壬式诀篇名在库（底本作「六 壬 式 诀」）');
  const seg = body.slice(body.indexOf('六  壬  式  诀'), body.indexOf('三、重'));
  ok(seg.length > 500 && seg.includes('凡起六壬，先立定地盘十二支'), '六壬存验：六壬式诀起例原文在库');

  // 月将表 12/12
  const rows = [];
  for (const line of seg.split('\n')) {
    const m = line.trim().match(/^(\S+) (\S+) ([子丑寅卯辰巳午未申酉戌亥]) (\S+)$/);
    if (m) rows.push([m[1], m[2], m[3], m[4]]);
  }
  eq(rows.length, 12, '六壬存验：十二将（月将）表 12 行齐全');
  let yjDiff = 0;
  for (const [zhongqi, , zhi, name] of rows) {
    const idx = ZHIS.indexOf(zhi);
    if (YUEJIANG[zhongqi] !== idx) yjDiff += 1;
    if (!JIANG_NAME[idx] || !JIANG_NAME[idx].includes(name)) yjDiff += 1;
  }
  eq(yjDiff, 0, '六壬存验：月将表 12/12 与 YUEJIANG（中气换将）及月将名相符');
  ok(body.includes('雨水 京直 亥 登明'), '六壬存验：底本讹字「京直」（当作惊蛰）照录在库');
  ok(rows.some((r) => r[0] === '雨水' && r[2] === '亥' && r[3] === '登明'), '六壬存验：雨水用亥登明与本法中气换将一致');

  // 十二神序 12/12
  const shenLine = seg.split('\n').find((x) => /贵人土\s+螣蛇火/.test(x));
  ok(!!shenLine, '六壬存验：十二神五行行在库');
  const shen = (shenLine || '').trim().split(/\s+/).filter(Boolean);
  eq(shen.length, 12, '六壬存验：十二神 12 位齐全');
  let shenDiff = 0;
  shen.forEach((tok, i) => { if (!tok.startsWith(JIANG[i])) shenDiff += 1; });
  eq(shenDiff, 0, '六壬存验：十二神序 12/12 与 JIANG（贵人…天后）相符');
  eq(shen.map((x) => x.slice(-1)).join(''), '土火火木土木土金土水金水', '六壬存验：十二神所配五行照录');

  // 阴阳贵人 10/10 与《三命通会》通行诀同表；与排六壬官修派 NOBLEMAN 五干昼夜互换（异说并存）
  const yangLine = seg.split('\n').find((x) => x.startsWith('阳贵：'));
  const yinLine = seg.split('\n').find((x) => x.startsWith('阴贵：'));
  ok(!!yangLine && !!yinLine, '六壬存验：阴阳贵人二行在库');
  const parseGui = (line) => [...line.matchAll(/([甲乙丙丁戊己庚辛壬癸])([子丑寅卯辰巳午未申酉戌亥])/g)].map((m) => [m[1], m[2]]);
  const yang = parseGui(yangLine || '');
  const yin = parseGui(yinLine || '');
  eq(yang.length, 10, '六壬存验：阳贵十干齐全');
  eq(yin.length, 10, '六壬存验：阴贵十干齐全');
  let tyDiff = 0;
  for (const [gan, zhi] of yang) {
    if (!TIANYI[gan] || !TIANYI[gan].includes(zhi)) tyDiff += 1;
  }
  eq(tyDiff, 0, '六壬存验：阳贵 10/10 与《三命通会》天乙贵人 TIANYI 二支相符');
  let tyDiff2 = 0;
  for (const [gan, zhi] of yin) {
    if (!TIANYI[gan] || !TIANYI[gan].includes(zhi)) tyDiff2 += 1;
  }
  eq(tyDiff2, 0, '六壬存验：阴贵 10/10 与《三命通会》天乙贵人 TIANYI 二支相符');
  let guanDiff = 0;
  for (const [gan, zhi] of yang) {
    if (guirenIdx(gan, false) === ZHIS.indexOf(zhi)) guanDiff += 1;
  }
  eq(guanDiff, 5, '六壬存验：与排六壬官修派 NOBLEMAN 昼贵仅 5/10 同（甲/乙/丙/辛/壬昼夜互换，异说并存）');
  let guanDiff2 = 0;
  for (const [gan, zhi] of yin) {
    if (guirenIdx(gan, true) === ZHIS.indexOf(zhi)) guanDiff2 += 1;
  }
  eq(guanDiff2, 5, '六壬存验：与排六壬官修派 NOBLEMAN 夜贵仅 5/10 同（异说并存，不合并）');
  ok(yangLine.includes('甲丑') && yangLine.includes('己子') && yinLine.includes('甲未') && yinLine.includes('己申'), '六壬存验：甲/己贵人阴阳位原文在库');

  // 贵人顺逆通则与十二将原文
  ok(seg.includes('贵临地盘亥子丑寅卯辰六位顺行十二神，贵临巳午未申酉戌六位逆行十二神'), '六壬存验：贵人顺逆通则原文在库');

  const out = sixRenText({ date: { year: 2024, month: 2, day: 10 }, time: { hour: 12 }, gender: 'male' }).text;
  ok(out.includes('《六壬存验·六壬式诀》') && out.includes('10/10') && out.includes('12/12'), '排六壬出料参证带《六壬存验·六壬式诀》对拍说明');
  const f = FEATURES.find((x) => x.key === 'six-ren');
  ok(f && f.source.includes('《六壬存验·六壬式诀》'), '排六壬注册表出处含《六壬存验·六壬式诀》');
  eq(GANS.length, 10, '十干表长度');
  eq(JIANG.length, 12, '十二天将表长度');
}

/* ---------- 3. SOURCES.json 8B.1 大六壬洞灵心镜复核（维持待核实并写查证路径） ---------- */
{
  const sources = JSON.parse(readFileSync(new URL('../SOURCES.json', import.meta.url), 'utf8'));
  const s = sources['8B.1 大六壬洞灵心镜'];
  ok(!!s, 'SOURCES：8B.1 大六壬洞灵心镜条目在库');
  eq(s.状态, '待核实', 'SOURCES：8B.1 仍维持待核实（未证同书，不硬并入）');
  ok(String(s.核实依据).includes('0 命中'), 'SOURCES：8B.1 记明库内「洞灵心镜」检索 0 命中');
  ok(String(s.核实依据).includes('查证路径'), 'SOURCES：8B.1 写明查证路径');
  ok(String(s.核实依据).includes('大六壬心镜'), 'SOURCES：8B.1 记明库内《六壬心镜》正文题《大六壬心镜》');
  const xin = readBook('六壬心镜');
  ok(xin.body.includes('《大六壬心镜》'), '六壬心镜：正文题《大六壬心镜》在库');
  ok(!xin.body.includes('洞灵'), '六壬心镜：全文无「洞灵」二字（无法证与洞灵心镜同书）');
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('uncited-books-6.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
