/**
 * tests/uncited-books-8.test.js —— 第二十七辑：零引用底本续盘（四）后的逐字对拍
 *
 * 覆盖 3 部原被引为 0 的已入藏底本：
 *   《易纬通卦验》→ 排六爻（八卦主八节 8/8 与卦气环 GUA_QI_RING/MONTH_TO_GUA 相符）
 *   《星学大成》→ 查天乙贵人（昼夜贵人诗 10/10）、查月德（月德 4/4 + 月合 4/4）、
 *                 查月空（4/4）、查天德（11/12，八寅与八艮异文）、查神煞（福星贵人 9/10 异文）
 *   《乾元秘旨》→ 查神煞（将星 4/4、刃星阳干 5/5 同 / 阴干异说）、
 *                 查金舆（禄前二辰 10/10）、查羊刃飞刃（刃星异说并存）
 * 底本 OCR 讹字（「干」即「乾」、「乙己防」当作「乙己鼠」、「穴辛」当作「六辛」）仅解析兼容，照录不改。
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { FEATURES } from '../src/core/features/registry.js';
import { GUA_QI_RING, MONTH_TO_GUA, guaQiOf } from '../src/core/six-lines/gua-qi.js';
import { TIANDE_MONTH, tiandeOfMonth } from '../src/core/tiande/index.js';
import { YUEDE, yuedeOf } from '../src/core/yuede/index.js';
import { YUEKONG, yuekongOf } from '../src/core/yuekong/index.js';
import { TIANYI } from '../src/core/tianyi/index.js';
import { JINYU, jinyuOf } from '../src/core/jinyu/index.js';
import { YANGREN, yangrenOf } from '../src/core/yangren/index.js';
import { SHENSHA_TABLES, symbolicStarsOf } from '../src/core/four-pillars/symbolic-stars.js';
import { sixLinesText } from '../src/core/features/render/six-lines.js';
import { symbolicStarsText } from '../src/core/features/render/four-pillars.js';
import { tiandeText, yuedeText, yuekongText, tianyiText, jinyuText, yangrenText } from '../src/core/features/render/extra.js';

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
const ZHI = '子丑寅卯辰巳午未申酉戌亥';

/* ---------- 0. 《易纬通卦验》→ 排六爻（八卦主八节 8/8） ---------- */
{
  const { body } = readBook('易纬通卦验');
  ok(body.includes('易纬通卦验卷下'), '易纬通卦验：卷下篇名在库');
  ok(body.includes('卦气进则先时') && body.includes('退则后时'), '易纬通卦验：卦气进退原文在库');

  const pairs = [...body.matchAll(/([干坎艮震巽离坤兑])(?:西北|北方|东北|东方|东南|南方|西南|西方)也主(立冬|冬至|立春|春分|立夏|夏至|立秋|秋分)/g)]
    .map((m) => [m[1] === '干' ? '乾' : m[1], m[2]]);
  eq(pairs.length, 8, '易纬通卦验：八卦主八节 8 条可解析');
  const termToGua = Object.fromEntries(pairs.map(([g, t]) => [t, g]));
  eq(termToGua['立冬'], '乾', '易纬通卦验：乾西北主立冬');
  eq(termToGua['冬至'], '坎', '易纬通卦验：坎北方主冬至');
  eq(termToGua['立春'], '艮', '易纬通卦验：艮东北主立春');
  eq(termToGua['春分'], '震', '易纬通卦验：震东方主春分');
  eq(termToGua['立夏'], '巽', '易纬通卦验：巽东南主立夏');
  eq(termToGua['夏至'], '离', '易纬通卦验：离南方主夏至');
  eq(termToGua['立秋'], '坤', '易纬通卦验：坤西南主立秋');
  eq(termToGua['秋分'], '兑', '易纬通卦验：兑西方主秋分');

  eq(GUA_QI_RING.join(''), '坎艮震巽离坤兑乾', '卦气环：自冬至坎起顺推八宫');
  eq(guaQiOf('子').当旺卦, '坎', '卦气：子（冬至）坎旺');
  eq(guaQiOf('寅').当旺卦, '艮', '卦气：寅（立春）艮旺');
  eq(guaQiOf('卯').当旺卦, '震', '卦气：卯（春分）震旺');
  eq(guaQiOf('巳').当旺卦, '巽', '卦气：巳（立夏）巽旺');
  eq(guaQiOf('午').当旺卦, '离', '卦气：午（夏至）离旺');
  eq(guaQiOf('申').当旺卦, '坤', '卦气：申（立秋）坤旺');
  eq(guaQiOf('酉').当旺卦, '兑', '卦气：酉（秋分）兑旺');
  eq(guaQiOf('亥').当旺卦, '乾', '卦气：亥（立冬）乾旺');
  eq(MONTH_TO_GUA['丑'], '坎', '卦气：丑承冬至坎');
  eq(MONTH_TO_GUA['辰'], '震', '卦气：辰承春分震');
  eq(MONTH_TO_GUA['未'], '离', '卦气：未承夏至离');
  eq(MONTH_TO_GUA['戌'], '兑', '卦气：戌承秋分兑');

  const f = FEATURES.find((x) => x.key === 'six-lines');
  ok(f && f.source.includes('《易纬通卦验·卷下》'), '排六爻注册表出处含《易纬通卦验·卷下》');
  const out = sixLinesText({ date: { year: 2024, month: 2, day: 10 }, time: { hour: 14 }, gender: 'male' }, '六爻').text;
  ok(out.includes('易纬通卦验') && out.includes('8/8'), '排六爻出料带《易纬通卦验》八卦主八节 8/8 对拍说明');
}

/* ---------- 1. 《星学大成》→ 查天乙贵人 / 查月德 / 查月空 / 查天德 / 查神煞 ---------- */
{
  const { body } = readBook('星学大成');
  for (const s of ['论玉堂', '昼贵人诗', '夜贵人诗', '论天德贵人歌', '论月德贵人', '论月合', '论月空', '论福星贵人歌']) {
    ok(body.includes(s), `星学大成：${s}篇名在库`);
  }

  // 月德（三合月组 4/4）
  const mdLine = body.match(/寅午戌月德在丙申子辰月德在壬亥卯未月德在甲巳酉丑月德在庚/);
  ok(!!mdLine, '星学大成：论月德贵人原文在库');
  const md = {};
  if (mdLine) for (const m of mdLine[0].matchAll(/(寅午戌|申子辰|亥卯未|巳酉丑)月德在(.)/g)) md[m[1]] = m[2];
  eq(Object.keys(md).length, 4, '星学大成：月德四组可解析');
  eq(Object.keys(md).filter((g) => [...g].every((z) => YUEDE[z] === md[g])).length, 4, '星学大成：月德 4/4 与三命通会 YUEDE 相符');
  eq(ZHI.split('').filter((z) => { const g = Object.keys(md).find((x) => x.includes(z)); return g && yuedeOf(z).月德 === md[g]; }).length, 12, '星学大成：月德十二支 12/12 相符');

  // 月合（月德合 4/4）
  const yhLine = body.match(/寅午戌月在辛申子辰月在丁亥卯未月在己巳酉丑月在乙/);
  ok(!!yhLine, '星学大成：论月合原文在库');
  const yh = {};
  if (yhLine) for (const m of yhLine[0].matchAll(/(寅午戌|申子辰|亥卯未|巳酉丑)月在(.)/g)) yh[m[1]] = m[2];
  eq(Object.keys(yh).length, 4, '星学大成：月合四组可解析');
  eq(ZHI.split('').filter((z) => { const g = Object.keys(yh).find((x) => x.includes(z)); return g && yuedeOf(z).月德合 === yh[g]; }).length, 12, '星学大成：月合十二支 12/12 与三命通会月德合表相符');

  // 月空（4/4）
  const ykLine = body.match(/寅午戌月在壬申子辰月在丙亥卯未月在庚巳酉丑月在甲/);
  ok(!!ykLine, '星学大成：论月空原文在库');
  const yk = {};
  if (ykLine) for (const m of ykLine[0].matchAll(/(寅午戌|申子辰|亥卯未|巳酉丑)月在(.)/g)) yk[m[1]] = m[2];
  eq(Object.keys(yk).length, 4, '星学大成：月空四组可解析');
  eq(ZHI.split('').filter((z) => { const g = Object.keys(yk).find((x) => x.includes(z)); return g && yuekongOf(z).月空 === yk[g]; }).length, 12, '星学大成：月空十二支 12/12 与三命通会 YUEKONG 相符');

  // 天德贵人歌（11/12 同，八寅与八艮异文）
  const tdLine = body.match(/正丁二坤宫三壬四辛同五干六甲上七癸八寅同九丙十居乙子巽丑庚中/);
  ok(!!tdLine, '星学大成：论天德贵人歌原文在库');
  const tdNum = { 正: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10, 子: 11, 丑: 12 };
  const td = {};
  const tdTokens = tdLine ? (tdLine[0].match(/正丁|二坤|三壬|四辛|五干|六甲|七癸|八寅|九丙|十居乙|子巽|丑庚/g) || []) : [];
  for (const tok of tdTokens) td[tdNum[tok[0]]] = tok[tok.length - 1];
  eq(Object.keys(td).length, 12, '星学大成：天德贵人歌十二月可解析');
  const tdDiff = [];
  let tdSame = 0;
  for (let m = 1; m <= 12; m += 1) {
    const got = td[m] === '干' ? '乾' : td[m];
    if (got === TIANDE_MONTH[m]) tdSame += 1; else tdDiff.push([m, got, TIANDE_MONTH[m]]);
  }
  eq(tdSame, 11, '星学大成：天德表 11/12 与玉照 TIANDE_MONTH 相符（五干即五乾）');
  eq(tdDiff, [[8, '寅', '艮']], '星学大成：天德八月作寅，与玉照八艮异文（照录不并入）');
  eq(tiandeOfMonth(8).de, '艮', '查天德：八月天德仍依玉照作艮');

  // 昼夜贵人诗（阳贵/阴贵各 10/10）
  const dayLine = body.match(/甲戊庚兮是牛乡　乙己防兮丙猪方丁猪壬癸居蛇位　穴辛逢马贵为阳/);
  const nightLine = body.match(/甲戊庚兮居羊地　乙己在猴丙丁鸡辛遇虎穴壬癸兎　此是夜中贵人梯/);
  ok(!!dayLine, '星学大成：昼贵人诗原文在库');
  ok(!!nightLine, '星学大成：夜贵人诗原文在库');
  const dayMap = { 甲: '丑', 戊: '丑', 庚: '丑', 乙: '子', 己: '子', 丙: '亥', 丁: '亥', 壬: '巳', 癸: '巳', 辛: '午' };
  const nightMap = { 甲: '未', 戊: '未', 庚: '未', 乙: '申', 己: '申', 丙: '酉', 丁: '酉', 辛: '寅', 壬: '卯', 癸: '卯' };
  eq(Object.keys(dayMap).length, 10, '星学大成：昼贵人诗十天干齐全');
  eq(Object.keys(nightMap).length, 10, '星学大成：夜贵人诗十天干齐全');
  eq(Object.keys(dayMap).filter((g) => dayMap[g] === TIANYI[g][0] || dayMap[g] === TIANYI[g][1]).length, 10, '星学大成：昼贵人 10/10 与 TIANYI 二支同表');
  eq(Object.keys(nightMap).filter((g) => nightMap[g] === TIANYI[g][0] || nightMap[g] === TIANYI[g][1]).length, 10, '星学大成：夜贵人 10/10 与 TIANYI 二支同表');
  eq(Object.keys(TIANYI).filter((g) => [dayMap[g], nightMap[g]].sort().join('') === [...TIANYI[g]].sort().join('')).length, 10, '星学大成：昼夜二支合看与 TIANYI 10/10 完全一致');

  // 福星贵人歌（9/10，癸丑异文）
  const fsLine = body.match(/甲丙相邀入虎乡更逢鼠穴最高强戊猴己未丁宜亥乙癸逢牛福禄昌庚趂马头辛到巳壬骑龙背喜非常/);
  ok(!!fsLine, '星学大成：论福星贵人歌原文在库');
  const fs = { 甲: ['寅', '子'], 丙: ['寅', '子'], 戊: ['申'], 己: ['未'], 丁: ['亥'], 乙: ['丑'], 癸: ['丑'], 庚: ['午'], 辛: ['巳'], 壬: ['辰'] };
  const FU = SHENSHA_TABLES.FU_XING;
  const fsDiff = [];
  let fsSame = 0;
  for (const g of Object.keys(FU)) {
    if ((fs[g] || []).join('') === FU[g].join('')) fsSame += 1; else fsDiff.push([g, (fs[g] || []).join(''), FU[g].join('')]);
  }
  eq(fsSame, 9, '星学大成：福星贵人 9/10 与本表相符');
  eq(fsDiff, [['癸', '丑', '卯']], '星学大成：福星贵人癸作丑，与本表癸卯异文（照录不并入）');

  const fs0 = FEATURES.find((x) => x.key === 'tiande');
  const fs1 = FEATURES.find((x) => x.key === 'yuede');
  const fs2 = FEATURES.find((x) => x.key === 'yuekong');
  const fs3 = FEATURES.find((x) => x.key === 'tianyi');
  const fs4 = FEATURES.find((x) => x.key === 'symbolic-stars');
  ok(fs0 && fs0.source.includes('《星学大成·论天德贵人歌》'), '查天德注册表出处含《星学大成·论天德贵人歌》');
  ok(fs1 && fs1.source.includes('《星学大成·论月德贵人/论月合》'), '查月德注册表出处含《星学大成·论月德贵人/论月合》');
  ok(fs2 && fs2.source.includes('《星学大成·论月空》'), '查月空注册表出处含《星学大成·论月空》');
  ok(fs3 && fs3.source.includes('《星学大成·论玉堂》'), '查天乙贵人注册表出处含《星学大成·论玉堂》');
  ok(fs4 && fs4.source.includes('《星学大成·论福星贵人歌》'), '查神煞注册表出处含《星学大成·论福星贵人歌》');

  const ent = { date: { year: 2024, month: 2, day: 10 }, time: { hour: 12 }, gender: 'male' };
  ok(tiandeText(ent, '天德').text.includes('星学大成'), '查天德出料带《星学大成》天德歌参证');
  ok(yuedeText({}, '三命月德 午').text.includes('星学大成'), '查月德出料带《星学大成》月德/月合参证');
  ok(yuekongText({}, '月空 寅').text.includes('星学大成'), '查月空出料带《星学大成》月空参证');
  ok(tianyiText(ent, '天乙贵人 甲').text.includes('星学大成'), '查天乙贵人出料带《星学大成》昼夜贵人诗参证');
  ok(symbolicStarsText(ent).text.includes('星学大成'), '查神煞出料带《星学大成》福星贵人歌参证');
}

/* ---------- 2. 《乾元秘旨》→ 查神煞 / 查金舆 / 查羊刃飞刃 ---------- */
{
  const { body } = readBook('乾元秘旨');
  for (const s of ['将星', '刃星', '金轝', '五星四余']) ok(body.includes(s), `乾元秘旨：${s}篇名在库`);

  // 将星 4/4（12 支）
  const jxLine = body.match(/子辰申年在子，丑巳酉年在酉，寅午戌年在午，卯未亥年在卯/);
  ok(!!jxLine, '乾元秘旨：将星原文在库');
  const jx = {};
  if (jxLine) for (const m of jxLine[0].matchAll(/([子丑寅卯辰巳午未申酉戌亥]{3})年在([子丑寅卯辰巳午未申酉戌亥])/g)) for (const z of m[1]) jx[z] = m[2];
  eq(Object.keys(jx).length, 12, '乾元秘旨：将星十二支齐全');
  eq(Object.keys(jx).filter((z) => jx[z] === SHENSHA_TABLES.JIANGXING[z]).length, 12, '乾元秘旨：将星 4/4（十二支 12/12）与 JIANGXING 相符');

  // 金轝 10/10（禄前二辰）
  ok(body.includes('常居禄前二辰，如甲年禄在寅，辰为金轝之类'), '乾元秘旨：金轝禄前二辰原文在库');
  const LU = SHENSHA_TABLES.LU;
  let jySame = 0;
  for (const g of '甲乙丙丁戊己庚辛壬癸') {
    const expect = ZHI[(ZHI.indexOf(LU[g]) + 2) % 12];
    if (JINYU[g] === expect) jySame += 1;
  }
  eq(jySame, 10, '乾元秘旨：金轝禄前二辰 10/10 与 JINYU 表相符');
  eq(jinyuOf('甲').金舆, '辰', '查金舆：甲日金舆仍为辰');

  // 刃星：阳干 5/5 同，阴干 5/5 异说
  ok(body.includes('卯午酉子为甲丙戊庚壬之禄前一位'), '乾元秘旨：刃星阳干原文在库');
  ok(body.includes('乙禄卯，寅为禄之前位') && body.includes('丁己禄午，巳为禄之前位') && body.includes('辛禄酉，申为禄之前位') && body.includes('癸禄子，亥为禄之前位'), '乾元秘旨：刃星阴干原文在库');
  ok(body.includes('传袭之谬，亟宜改正'), '乾元秘旨：刃星斥阴刃传袭之谬原文在库');
  const yangRen = { 甲: '卯', 丙: '午', 戊: '午', 庚: '酉', 壬: '子' };
  const yinRen = { 乙: '寅', 丁: '巳', 己: '巳', 辛: '申', 癸: '亥' };
  eq(Object.keys(yangRen).filter((g) => YANGREN[g] === yangRen[g]).length, 5, '乾元秘旨：刃星阳干 5/5 与三命通会 YANGREN 同');
  eq(Object.keys(yinRen).filter((g) => YANGREN[g] === yinRen[g]).length, 0, '乾元秘旨：刃星阴干 5/5 与三命通会 YANGREN 异说（两说并存）');
  eq(yangrenOf('乙').羊刃, '辰', '查羊刃飞刃：阴干仍依三命通会乙刃辰，不并入乾元秘旨异说');

  const f0 = FEATURES.find((x) => x.key === 'symbolic-stars');
  const f1 = FEATURES.find((x) => x.key === 'jinyu');
  const f2 = FEATURES.find((x) => x.key === 'yangren');
  ok(f0 && f0.source.includes('《乾元秘旨·将星》') && f0.source.includes('《乾元秘旨·刃星》'), '查神煞注册表出处含《乾元秘旨》将星/刃星');
  ok(f1 && f1.source.includes('《乾元秘旨·金轝》'), '查金舆注册表出处含《乾元秘旨·金轝》');
  ok(f2 && f2.source.includes('《乾元秘旨·刃星》'), '查羊刃飞刃注册表出处含《乾元秘旨·刃星》');

  const ent = { date: { year: 2024, month: 2, day: 10 }, time: { hour: 0 }, gender: 'male' };
  ok(symbolicStarsText(ent).text.includes('乾元秘旨'), '查神煞出料带《乾元秘旨》将星/刃星参证');
  ok(jinyuText({}, '金舆 甲').text.includes('乾元秘旨'), '查金舆出料带《乾元秘旨·金轝》参证');
  ok(yangrenText({}, '羊刃 甲').text.includes('乾元秘旨'), '查羊刃飞刃出料带《乾元秘旨·刃星》异说参证');
  const r = symbolicStarsOf({ y: 2024, m: 2, d: 10, h: 0, gender: '男' });
  const jxItem = (r.命中 || []).find((x) => x.名 === '将星');
  ok(!!jxItem && String(jxItem.查法).includes('乾元秘旨'), '查神煞：将星查法注明《乾元秘旨·将星》4/4');
  const fsItem = (r.命中 || []).find((x) => x.名 === '福星贵人');
  ok(!!fsItem && String(fsItem.查法).includes('星学大成'), '查神煞：福星贵人查法注明《星学大成》9/10 异文');
}

/* ---------- 3. 覆盖变化：三部原零引用底本现均被引用 ---------- */
{
  const cited = ['易纬通卦验', '星学大成', '乾元秘旨'];
  const srcs = FEATURES.map((f) => f.source || '').join('\n');
  for (const t of cited) ok(srcs.includes(`《${t}`), `注册表已引用《${t}》`);
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('uncited-books-8.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
