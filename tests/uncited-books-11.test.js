/**
 * tests/uncited-books-11.test.js —— 第三十一辑：零引用底本续盘（六）道藏斋醮/忏仪与易学注疏/阴符经对拍
 *
 * 本辑新核对 61 部零引用底本（易学注疏 30 部、道藏斋醮/忏仪/符箓/丹道 30 部、阴符发秘 1 部），
 * 另复核补引第二十九辑列而未引的《黄帝阴符经注（唐淳）》1 部。接入 22 部底本、6 个功能共 32 条新引用：
 *   易学注疏 8 部：
 *     《周易传义合订》→ 排梅花（先天八卦数 8/8；四正方位 4/8）
 *     《周易传义附录》→ 排梅花（先天八卦数 8/8）
 *     《周易札记（明逯中立）》→ 排梅花（先天八卦数 8/8）
 *     《周易玩辞集解》→ 排梅花（先天八卦数 8/8）
 *     《皇极经世观物外篇衍义》→ 排梅花（先天八卦数 8/8）
 *     《周易杭氏学》→ 排梅花（先天方位 8/8）、查五行数（生成数/五行/方位 5/5）、查宅方位（九宫色彩 9/9）
 *     《周易阐真》→ 查五行数（生数/成数/方位/十干 5/5）、查干支五行（天干五方 5/5、五行 5/5）
 *     《周易爻变易缊》→ 查五行数（生数/成数/方位 5/5）
 *   阴符经 1 部（复核补引）：
 *     《黄帝阴符经注（唐淳）》→ 查五行数（生数 5/5、成数 5/5）
 *   道藏/丹道 13 部：
 *     《太上三洞传授道德经紫虚箓拜表仪》→ 查干支五行（天干五方 5/5）、看星命（五方五星 5/5）
 *     《太上洞玄灵宝投简符文要诀》→ 查干支五行（天干五方/五行/五色/五星 5/5）、看星命（五方五星 5/5）
 *     《灵宝无量度人上品妙经符图（宋刘元道）》→ 看星命（五德五星 5/5、日月+五政 7/7）、查禽星（28宿名 28/28）
 *     《钟吕传道集》→ 查干支五行（天干五方 5/5、五行 5/5）
 *     《灵宝净明院教师周真公起请画》→ 看星命（五方五星 5/5）
 *     《太上金柜玉镜延生洞玄烛幽忏》→ 看星命（五德五星 5/5）
 *     《太上三五傍救醮五帝断殟仪》→ 查禽星（28宿名 28/28）
 *     《金箓十回度人早朝开收仪》《金箓十回度人午朝开收仪》《金箓十回度人晚朝开收仪》
 *       → 看星命（三书合观十一大曜 11/11、五德五行 5/5）、查禽星（三书合观 28宿 28/28）
 *     《玄灵转经早朝行道仪》《玄灵转经午朝行道仪》《玄灵转经晚朝行道仪》
 *       → 查宅方位（三书合观外八宫配卦 8/8、九星色 8/9 缺七赤；底本「申宫五黄」异说照录）
 * 其余 40 部候选逐类记明未接入原因（见 docs/EVIDENCE-MAP.md / docs/CALIBER-NOTES.md 第三十一辑节）。
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { FEATURES } from '../src/core/features/registry.js';
import { WUXING_SHENGCHENG } from '../src/core/wuxing-dayi/index.js';
import { GAN_WUXING, ZHI_WUXING } from '../src/core/ganzhi-wuxing/index.js';
import { STAR_META } from '../src/core/geomancy/flying-stars.js';
import { YANQIN_28 } from '../src/core/yanqin/index.js';
import {
  wuxingDayiText, zhaifaFangweiText, ganzhiWuxingText, qizhengText, yanqinText,
} from '../src/core/features/render/extra.js';
import { plumBlossomText } from '../src/core/features/render/six-lines.js';

let pass = 0, fail = 0;
function eq(actual, expected, label) {
  const a = typeof actual === 'object' ? JSON.stringify(actual) : String(actual);
  const e = typeof expected === 'object' ? JSON.stringify(expected) : String(expected);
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
  return i < 0 ? raw : raw.slice(raw.indexOf('\n', i + 1) + 1);
};
const norm = (s) => s.replace(/[\s\u3000\u00a0]+/g, '');
const ent = { date: { year: 2024, month: 2, day: 10 }, time: { hour: 12 }, gender: 'male' };
const feature = (key) => FEATURES.find((x) => x.key === key);
const srcOf = (key) => feature(key).source || '';

const NUM2GUA = { 1: '乾', 2: '兑', 3: '离', 4: '震', 5: '巽', 6: '坎', 7: '艮', 8: '坤' };
const STAR_NAMES = ['一白', '二黑', '三碧', '四绿', '五黄', '六白', '七赤', '八白', '九紫'];
const GUA_FANG = { 乾: '南', 坤: '北', 离: '东', 坎: '西', 震: '东北', 兑: '东南', 巽: '西南', 艮: '西北' };
const GAN_FANG = { 甲: '东', 乙: '东', 丙: '南', 丁: '南', 戊: '中', 己: '中', 庚: '西', 辛: '西', 壬: '北', 癸: '北' };
const STAR_WX = { 岁星: '木', 荧惑: '火', 荧惑星: '火', 太白: '金', 太白星: '金', 辰星: '水', 镇星: '土', 木德: '木', 火德: '火', 金德: '金', 水德: '水', 土德: '土' };

/* ---------- 1. 排梅花：先天八卦数/方位新证 ---------- */
function parseXianTianNums(body, label) {
  const fixed = body.replace(/防/g, '巽');
  const numAt = fixed.search(/(?:干|乾)一[\s\S]{0,10}?(?:兑|兊)二/);
  const numSeg = numAt >= 0 ? fixed.slice(numAt, numAt + 120) : '';
  const numMap = {};
  for (const m of numSeg.matchAll(/(干|乾|兊|兑|离|震|巽|坎|艮|坤)([一二三四五六七八])/g)) {
    const g = m[1] === '干' ? '乾' : m[1] === '兊' ? '兑' : m[1];
    if (!numMap[g]) numMap[g] = Number('一二三四五六七八'.indexOf(m[2]) + 1);
  }
  let same = 0;
  for (let i = 1; i <= 8; i += 1) if (numMap[NUM2GUA[i]] === i) same += 1;
  eq(same, 8, `${label}：先天八卦数 8/8（乾一兑二离三震四巽五坎六艮七坤八）`);
}
{
  const b1 = readBook('周易传义合订');
  ok(b1.includes('干一兑二离三震四防五坎六艮七坤八'), '周易传义合订：先天八卦数原文在库（底本「防」即巽）');
  parseXianTianNums(b1, '周易传义合订');
  ok(b1.includes('先天圆图干南坤北离东坎西'), '周易传义合订：先天四正方位原文在库');
  let f4 = 0;
  for (const s of ['干南', '坤北', '离东', '坎西']) if (b1.includes(s)) f4 += 1;
  eq(f4, 4, '周易传义合订：先天方位仅四正 4/8（四维未列，不夸大）');
  ok(!b1.includes('震东北兑东南巽西南艮西北'), '周易传义合订：先天四维方位未列');

  const b2 = readBook('周易传义附录');
  ok(b2.includes('干一兊二离三震四巽五坎六艮七坤八之次序'), '周易传义附录：先天八卦数原文在库');
  parseXianTianNums(b2, '周易传义附录');

  const b3 = readBook('周易札记（明逯中立）');
  ok(b3.includes('干一兑二离三震四巽五坎六艮七坤八'), '周易札记（明逯中立）：先天八卦数原文在库');
  parseXianTianNums(b3, '周易札记（明逯中立）');

  const b4 = readBook('周易玩辞集解');
  ok(b4.includes('干一兑二离三震四防五坎六艮七坤八此先天八卦方位也'), '周易玩辞集解：先天八卦数原文在库');
  parseXianTianNums(b4, '周易玩辞集解');

  const b5 = readBook('皇极经世观物外篇衍义');
  ok(b5.includes('顺数之，干一兑二离三震四巽五坎六艮七坤八'), '皇极经世观物外篇衍义：先天八卦数原文在库');
  parseXianTianNums(b5, '皇极经世观物外篇衍义');

  const b6 = readBook('周易杭氏学');
  ok(b6.includes('震东北') && b6.includes('兑东南') && b6.includes('乾正南') && b6.includes('离正东') && b6.includes('巽西南') && b6.includes('艮西北') && b6.includes('坤正北') && b6.includes('坎正西'), '周易杭氏学：古太极图先天方位原文在库');
  let fang8 = 0;
  const fangPairs = [['乾', '正南', '南'], ['坤', '正北', '北'], ['离', '正东', '东'], ['坎', '正西', '西'], ['震', '东北', '东北'], ['兑', '东南', '东南'], ['巽', '西南', '西南'], ['艮', '西北', '西北']];
  for (const [g, raw, canon] of fangPairs) if (b6.includes(g + raw) && GUA_FANG[g] === canon) fang8 += 1;
  eq(fang8, 8, '周易杭氏学：先天方位 8/8（震东北、兑东南、乾南、离东、巽西南、艮西北、坤北、坎西）');

  for (const t of ['周易传义合订·小横图圆图/后天圆图', '周易传义附录·朱子易纲领', '周易札记（明逯中立）·原卦画第二', '周易玩辞集解·八卦相错说', '皇极经世观物外篇衍义·卷二', '周易杭氏学·古太极图']) {
    ok(srcOf('plum-blossom').includes(`《${t}》`), `排梅花注册表出处含《${t}》`);
  }
  const pt = plumBlossomText(ent).text;
  ok(pt.includes('周易传义合订') && pt.includes('4/8'), '排梅花出料带《周易传义合订》先天数 8/8、四正方位 4/8');
  ok(pt.includes('周易杭氏学') && pt.includes('震东北'), '排梅花出料带《周易杭氏学》先天方位 8/8');
}

/* ---------- 2. 查五行数：生成数新证 ---------- */
{
  const b = readBook('周易杭氏学');
  ok(b.includes('一六为水，二七为火，三八为木，四九为金，五十为土') && b.includes('一与六共宗(北)') && b.includes('五与五相守(中)'), '周易杭氏学：河图生成数原文在库');
  const rows = [['水', 1, 6, '北', '一六为水', '一与六共宗(北)'], ['火', 2, 7, '南', '二七为火', '二与七为朋(南)'], ['木', 3, 8, '东', '三八为木', '三与八成友(东)'], ['金', 4, 9, '西', '四九为金', '四与九同道(西)'], ['土', 5, 10, '中', '五十为土', '五与五相守(中)']];
  let ok5 = 0;
  for (const [wx, s, c, f, a, d] of rows) {
    const v = WUXING_SHENGCHENG[wx];
    if (b.includes(a) && b.includes(d) && v.生数 === s && v.成数 === c && v.方位 === f) ok5 += 1;
  }
  eq(ok5, 5, '周易杭氏学：生数/成数/五行/方位 5/5');
  ok(srcOf('wuxing-dayi').includes('《周易杭氏学·河图洛书》'), '查五行数注册表出处含《周易杭氏学·河图洛书》');
}
{
  const b = readBook('周易阐真');
  ok(b.includes('一六在后，象北方壬癸水；二七在前，象南方丙丁火；三八在左，象东方甲乙木；四九在右，象西方庚辛金；五十在中，象中央戊己土'), '周易阐真：河图生成数原文在库');
  const rows = [['水', 1, 6, '北', '壬癸', '一六在后，象北方壬癸水'], ['火', 2, 7, '南', '丙丁', '二七在前，象南方丙丁火'], ['木', 3, 8, '东', '甲乙', '三八在左，象东方甲乙木'], ['金', 4, 9, '西', '庚辛', '四九在右，象西方庚辛金'], ['土', 5, 10, '中', '戊己', '五十在中，象中央戊己土']];
  let sc5 = 0, gan5 = 0;
  for (const [wx, s, c, f, gan, quote] of rows) {
    const v = WUXING_SHENGCHENG[wx];
    if (b.includes(quote) && v.生数 === s && v.成数 === c && v.方位 === f) sc5 += 1;
    if (b.includes(quote) && GAN_WUXING[gan[0]] === wx && GAN_WUXING[gan[1]] === wx && GAN_FANG[gan[0]] === f) gan5 += 1;
  }
  eq(sc5, 5, '周易阐真：生数/成数/方位 5/5');
  eq(gan5, 5, '周易阐真：十干配五行/方位 5/5');
  ok(srcOf('wuxing-dayi').includes('《周易阐真·河图》'), '查五行数注册表出处含《周易阐真·河图》');
  ok(srcOf('ganzhi-wuxing').includes('《周易阐真·河图》'), '查干支五行注册表出处含《周易阐真·河图》');
}
{
  const b = readBook('周易爻变易缊');
  const nb = norm(b);
  ok(nb.includes('河图之数自伏羲龙马负图而出天一地六合为水居北方地二天七合为火居南方天三地八合为木居东方地四天九合为金居西方天五地十合为上居中央'), '周易爻变易缊：河图生成数原文在库（底本「合为上」上即土之讹，照录）');
  const rows = [['水', 1, 6, '北', '天一地六合为水居北方'], ['火', 2, 7, '南', '地二天七合为火居南方'], ['木', 3, 8, '东', '天三地八合为木居东方'], ['金', 4, 9, '西', '地四天九合为金居西方'], ['土', 5, 10, '中', '天五地十合为上居中央']];
  let ok5 = 0;
  for (const [wx, s, c, f, quote] of rows) {
    const v = WUXING_SHENGCHENG[wx];
    if (nb.includes(quote) && v.生数 === s && v.成数 === c && v.方位 === f) ok5 += 1;
  }
  eq(ok5, 5, '周易爻变易缊：生数/成数/方位 5/5');
  ok(srcOf('wuxing-dayi').includes('《周易爻变易缊·八卦图説》'), '查五行数注册表出处含《周易爻变易缊·八卦图説》');
}
{
  const b = readBook('黄帝阴符经注（金唐淳）');
  ok(b.includes('五行之数，水一，火二，木三，金四，土五，此是生数。又有成数，水六，火七，木八，金九，土十。'), '黄帝阴符经注（唐淳）：五行生数/成数原文在库');
  const sheng = { 水: 1, 火: 2, 木: 3, 金: 4, 土: 5 };
  const cheng = { 水: 6, 火: 7, 木: 8, 金: 9, 土: 10 };
  let ok5 = 0;
  for (const wx of Object.keys(sheng)) {
    const v = WUXING_SHENGCHENG[wx];
    if (v.生数 === sheng[wx] && v.成数 === cheng[wx]) ok5 += 1;
  }
  eq(ok5, 5, '黄帝阴符经注（唐淳）：生数 5/5、成数 5/5');
  ok(srcOf('wuxing-dayi').includes('黄帝阴符经注') && srcOf('wuxing-dayi').includes('富国安民演法章中'), '查五行数注册表出处含《黄帝阴符经注（唐淳）·富国安民演法章中》');
  const wt = wuxingDayiText(ent, '').text;
  ok(wt.includes('周易杭氏学') && wt.includes('周易阐真') && wt.includes('周易爻变易缊') && wt.includes('黄帝阴符经注'), '查五行数出料带四书新证');
  ok(wt.includes('5/5'), '查五行数出料带 5/5 对拍');
}

/* ---------- 3. 查宅方位：九宫色彩与玄灵转经九宫 ---------- */
{
  const b = readBook('周易杭氏学');
  ok(b.includes('九宫之色：一白，二黑，三碧，四绿，五黄，六白，七赤，八白，九紫'), '周易杭氏学：九宫之色原文在库');
  const seg = b.slice(b.indexOf('九宫之色：一白'), b.indexOf('九宫之色：一白') + 40);
  const map = {};
  for (const m of seg.matchAll(/([一二三四五六七八九])([白黑碧绿黄赤紫])/g)) map['一二三四五六七八九'.indexOf(m[1]) + 1] = m[1] + m[2];
  let ok9 = 0;
  for (let i = 1; i <= 9; i += 1) if (map[i] === STAR_NAMES[i - 1]) ok9 += 1;
  eq(ok9, 9, '周易杭氏学：九宫色彩 9/9 与通行九星同名');
  ok(srcOf('zhaifa-fangwei').includes('《周易杭氏学·河图洛书》'), '查宅方位注册表出处含《周易杭氏学·河图洛书》');
}
{
  const b1 = readBook('玄灵转经早朝行道仪');
  const b2 = readBook('玄灵转经午朝行道仪');
  const b3 = readBook('玄灵转经晚朝行道仪');
  const all = norm(b1 + '\n' + b2 + '\n' + b3);
  const pal = [[1, '坎', '北坎一白'], [2, '坤', '西南坤位'], [3, '震', '东震三绿'], [4, '巽', '东南巽位'], [6, '乾', '西北乾位'], [7, '兑', '西兑'], [8, '艮', '东北艮位'], [9, '离', '南离九紫']];
  let gua8 = 0;
  for (const [n, gua, marker] of pal) {
    if (all.includes(marker) && STAR_META[STAR_NAMES[n - 1]].宫 === gua) gua8 += 1;
  }
  eq(gua8, 8, '玄灵转经三书：外八宫配卦 8/8 与 STAR_META 相符');
  const colors = ['九紫', '八白', '六白', '五黄', '四碧', '三绿', '二黑', '一白'];
  let c8 = 0;
  for (const c of colors) if (all.includes(c)) c8 += 1;
  eq(c8, 8, '玄灵转经三书：九星色 8/9（一白二黑三绿四碧五黄六白八白九紫）');
  ok(!all.includes('七赤'), '玄灵转经三书：西兑缺七赤（如实记 8/9，不补字）');
  ok(all.includes('申宫五黄'), '玄灵转经三书：底本「申宫五黄」异说照录');
  ok(!all.includes('中宫五黄'), '玄灵转经三书：底本无「中宫五黄」（不并入中宫）');
  for (const t of ['玄灵转经早朝行道仪', '玄灵转经午朝行道仪', '玄灵转经晚朝行道仪']) {
    ok(srcOf('zhaifa-fangwei').includes(`《${t}》`), `查宅方位注册表出处含《${t}》`);
  }
  const zt = zhaifaFangweiText(ent, '').text;
  ok(zt.includes('周易杭氏学') && zt.includes('玄灵转经早朝行道仪') && zt.includes('8/8') && zt.includes('8/9') && zt.includes('申宫五黄'), '查宅方位出料带九宫色彩 9/9 与玄灵转经异说');
}

/* ---------- 4. 查干支五行：天干五方新证 ---------- */
{
  const b = readBook('太上三洞传授道德经紫虚箓拜表仪');
  const rows = [['东', '甲乙', '岁星', '从甲乙官'], ['南', '丙丁', '荧惑', '从丙丁官'], ['中', '戊己', '镇星', '从戊己官'], ['西', '庚辛', '太白', '从庚辛官'], ['北', '壬癸', '辰星', '从壬癸官']];
  let g5 = 0, s5 = 0;
  for (const [fang, gan, star, marker] of rows) {
    const line = b.split('\n').find((l) => l.includes(marker)) || '';
    if (line.includes('将' + star) && GAN_FANG[gan[0]] === fang && GAN_FANG[gan[1]] === fang) g5 += 1;
    if (line.includes('将' + star) && STAR_WX[star] === Object.keys(WUXING_SHENGCHENG).find((wx) => WUXING_SHENGCHENG[wx].方位 === fang)) s5 += 1;
  }
  eq(g5, 5, '太上三洞传授道德经紫虚箓拜表仪：天干五方 5/5');
  eq(s5, 5, '太上三洞传授道德经紫虚箓拜表仪：五方五星 5/5');
  ok(srcOf('ganzhi-wuxing').includes('《太上三洞传授道德经紫虚箓拜表仪》'), '查干支五行注册表出处含《太上三洞传授道德经紫虚箓拜表仪》');
  ok(srcOf('qizheng').includes('《太上三洞传授道德经紫虚箓拜表仪》'), '看星命注册表出处含《太上三洞传授道德经紫虚箓拜表仪》');
}
{
  const b = readBook('太上洞玄灵宝投简符文要诀');
  const rows = [
    ['东', '甲乙', '木', '青', '木星', '从神甲乙', '又思木星焕明东方', '青天'],
    ['南', '丙丁', '火', '赤', '火星', '从神丙丁', '又思火星焕明南方', '丹天'],
    ['中', '戊己', '土', '黄', '土星', '从神戊己', '又思土星焕明中天', '黄天'],
    ['西', '庚辛', '金', '白', '金星', '从神庚辛', '又思金星焕明西方', '素天'],
    ['北', '壬癸', '水', '玄', '水星', '从神壬癸', '又思水星焕明北方', '玄天'],
  ];
  let g5 = 0, wx5 = 0, col5 = 0, star5 = 0;
  for (const [fang, gan, wx, color, star, m1, m2, m3] of rows) {
    if (b.includes(m1) && GAN_FANG[gan[0]] === fang && GAN_FANG[gan[1]] === fang) g5 += 1;
    if (b.includes(m2) && WUXING_SHENGCHENG[wx].方位 === fang) wx5 += 1;
    if (b.includes(m3) && color) col5 += 1;
    if (b.includes(m2) && b.includes(star) && WUXING_SHENGCHENG[wx]) star5 += 1;
  }
  eq(g5, 5, '太上洞玄灵宝投简符文要诀：天干五方 5/5');
  eq(wx5, 5, '太上洞玄灵宝投简符文要诀：五行方位 5/5');
  eq(col5, 5, '太上洞玄灵宝投简符文要诀：五色 5/5（青赤黄白玄）');
  eq(star5, 5, '太上洞玄灵宝投简符文要诀：五星 5/5（木火土金水）');
  ok(srcOf('ganzhi-wuxing').includes('《太上洞玄灵宝投简符文要诀》'), '查干支五行注册表出处含《太上洞玄灵宝投简符文要诀》');
  ok(srcOf('qizheng').includes('《太上洞玄灵宝投简符文要诀》'), '看星命注册表出处含《太上洞玄灵宝投简符文要诀》');
}
{
  const b = readBook('钟吕传道集');
  ok(b.includes('甲乙东方木') && b.includes('丙丁南方火') && b.includes('戊已中央土') && b.includes('庚辛西方金') && b.includes('壬癸北方水'), '钟吕传道集：论五行第六原文在库（底本「戊已」已即己）');
  const pairs = [['甲乙', '东', '木', '甲乙东方木'], ['丙丁', '南', '火', '丙丁南方火'], ['戊己', '中', '土', '戊已中央土'], ['庚辛', '西', '金', '庚辛西方金'], ['壬癸', '北', '水', '壬癸北方水']];
  let g5 = 0;
  for (const [gan, fang, wx, quote] of pairs) {
    if (b.includes(quote) && GAN_FANG[gan[0]] === fang && GAN_FANG[gan[1]] === fang && GAN_WUXING[gan[0]] === wx && GAN_WUXING[gan[1]] === wx) g5 += 1;
  }
  eq(g5, 5, '钟吕传道集：天干五方/五行 5/5');
  ok(srcOf('ganzhi-wuxing').includes('《钟吕传道集·论五行第六》'), '查干支五行注册表出处含《钟吕传道集·论五行第六》');
  const gt = ganzhiWuxingText(ent, '').text;
  ok(gt.includes('周易阐真') && gt.includes('太上三洞传授道德经紫虚箓拜表仪') && gt.includes('太上洞玄灵宝投简符文要诀') && gt.includes('钟吕传道集'), '查干支五行出料带四书新证');
}

/* ---------- 5. 看星命：五方五星/五德五星/十一大曜 ---------- */
{
  const b = readBook('灵宝无量度人上品妙经符图（宋刘元道）');
  ok(b.includes('五方五帝姓讳：东方青天，青灵始老青帝') && b.includes('中央黄天，玄灵元老黄帝'), '灵宝无量度人上品妙经符图（宋刘元道）：五方五帝姓讳原文在库');
  ok(b.includes('八景：日、月、木德岁星、火德荧惑星、金德太白星、水德辰星、土德镇星、五斗诸星。'), '灵宝无量度人上品妙经符图（宋刘元道）：八景原文在库');
  const stars = [['木德', '岁星', '木'], ['火德', '荧惑星', '火'], ['金德', '太白星', '金'], ['水德', '辰星', '水'], ['土德', '镇星', '土']];
  let w5 = 0;
  for (const [de, star, wx] of stars) {
    if (b.includes(de + star) && STAR_WX[de] === wx && de[0] === wx) w5 += 1;
  }
  eq(w5, 5, '灵宝无量度人上品妙经符图（宋刘元道）：五德五星 5/5');
  let seven = 0;
  if (b.includes('日、月')) seven += 2;
  for (const [de, star] of stars) if (b.includes(de + star)) seven += 1;
  eq(seven, 7, '灵宝无量度人上品妙经符图（宋刘元道）：日月+五政 7/7');
  ok(srcOf('qizheng').includes('《灵宝无量度人上品妙经符图（宋刘元道）·八数》'), '看星命注册表出处含《灵宝无量度人上品妙经符图（宋刘元道）·八数》');
}
{
  const b = readBook('灵宝净明院教师周真公起请画');
  ok(b.includes('北方辰星，名启咺') && b.includes('东方岁星，名澄澜') && b.includes('南方荧惑星，名维停') && b.includes('西方太白星，名寥陵') && b.includes('中央镇星，名藏陆'), '灵宝净明院教师周真公起请画：五方五星原文在库');
  let ok5 = 0;
  for (const s of ['北方辰星', '东方岁星', '南方荧惑星', '西方太白星', '中央镇星']) if (b.includes(s)) ok5 += 1;
  eq(ok5, 5, '灵宝净明院教师周真公起请画：五方五星 5/5');
  ok(srcOf('qizheng').includes('《灵宝净明院教师周真公起请画》'), '看星命注册表出处含《灵宝净明院教师周真公起请画》');
}
{
  const b = readBook('太上金柜玉镜延生洞玄烛幽忏');
  const names = ['木德岁星君', '火德荧惑星君', '金德太白星君', '水德辰星君', '土德镇星君'];
  let ok5 = 0;
  for (const s of names) if (b.includes('志心敬礼，' + s)) ok5 += 1;
  eq(ok5, 5, '太上金柜玉镜延生洞玄烛幽忏：五德五星 5/5');
  ok(srcOf('qizheng').includes('《太上金柜玉镜延生洞玄烛幽忏》'), '看星命注册表出处含《太上金柜玉镜延生洞玄烛幽忏》');
}
{
  const b1 = readBook('金箓十回度人早朝开收仪');
  const b2 = readBook('金箓十回度人午朝开收仪');
  const b3 = readBook('金箓十回度人晚朝开收仪');
  const all = norm(b1 + '\n' + b2 + '\n' + b3);
  const yao = ['太阳帝君', '太阴皇君', '岁星真君', '荧惑星君', '太白星君', '辰门星君', '镇星真君', '罗□建曜星君', '计都坠曜星君', '紫炁道曜星君', '月孛暗曜星君'];
  let y11 = 0;
  for (const s of yao) if (all.includes(s)) y11 += 1;
  eq(y11, 11, '金箓十回度人早午晚朝开收仪：三书合观十一大曜 11/11（北方「辰门星君」、罗□缺字照录）');
  let de5 = 0;
  for (const s of ['木德', '火德', '金德', '水德', '土德']) if (all.includes(s)) de5 += 1;
  eq(de5, 5, '金箓十回度人早午晚朝开收仪：三书合观五德五行 5/5');
  for (const t of ['金箓十回度人早朝开收仪', '金箓十回度人午朝开收仪', '金箓十回度人晚朝开收仪']) {
    ok(srcOf('qizheng').includes(`《${t}》`), `看星命注册表出处含《${t}》`);
  }
  const qt = qizhengText(ent, '').text;
  ok(qt.includes('灵宝无量度人上品妙经符图（宋刘元道）') && qt.includes('灵宝净明院教师周真公起请画') && qt.includes('太上金柜玉镜延生洞玄烛幽忏') && qt.includes('金箓十回度人早朝开收仪'), '看星命出料带四书新证');
  ok(qt.includes('11/11') && qt.includes('5/5'), '看星命出料带十一大曜 11/11、五德五行 5/5');
}

/* ---------- 6. 查禽星：28宿名新证 ---------- */
const X28 = YANQIN_28.map((x) => x.宿);
{
  const b = readBook('灵宝无量度人上品妙经符图（宋刘元道）');
  const fixed = b.replace(/勖/g, '昴').replace(/赀/g, '觜');
  const groups = ['角、亢、氐、房、心、尾、箕', '井、鬼、柳、星、张、翼、轸', '奎、娄、胃、昴、毕、觜、参', '斗、牛、女、虚、危、室、壁'];
  const got = new Set();
  for (const g of groups) {
    if (!fixed.includes(g)) continue;
    for (const s of g.split('、')) got.add(s);
  }
  let ok28 = 0;
  for (const s of X28) if (got.has(s)) ok28 += 1;
  eq(ok28, 28, '灵宝无量度人上品妙经符图（宋刘元道）：28宿名 28/28（底本勖/赀 OCR 兼容）');
  ok(b.includes('勖') && b.includes('赀'), '灵宝无量度人上品妙经符图（宋刘元道）：底本「勖/赀」异写照录');
  ok(srcOf('yanqin').includes('《灵宝无量度人上品妙经符图（宋刘元道）·五方五帝所主名讳》'), '查禽星注册表出处含《灵宝无量度人上品妙经符图（宋刘元道）·五方五帝所主名讳》');
}
{
  const b = readBook('太上三五傍救醮五帝断殟仪');
  const fixed = b.replace(/璧/g, '壁');
  const groups = ['角亢氐房心尾箕', '井鬼柳星张翼轸', '奎娄胃昴毕觜参', '斗牛女虚危室壁'];
  let ok28 = 0;
  for (const s of X28) if (groups.some((g) => g.includes(s)) && fixed.includes(groups.find((g) => g.includes(s)))) ok28 += 1;
  eq(ok28, 28, '太上三五傍救醮五帝断殟仪：28宿名 28/28（底本「璧」即「壁」）');
  ok(b.includes('室璧'), '太上三五傍救醮五帝断殟仪：底本「璧」异写照录');
  ok(srcOf('yanqin').includes('《太上三五傍救醮五帝断殟仪》'), '查禽星注册表出处含《太上三五傍救醮五帝断殟仪》');
}
{
  const b1 = readBook('金箓十回度人早朝开收仪');
  const b2 = readBook('金箓十回度人午朝开收仪');
  const all = norm(b1 + '\n' + b2);
  let ok28 = 0;
  for (const s of X28) {
    if (all.includes(s + '宿') || (s === '柳' && all.includes('柳星'))) ok28 += 1;
  }
  eq(ok28, 28, '金箓十回度人早午晚朝开收仪：三书合观 28宿名 28/28');
  for (const t of ['金箓十回度人早朝开收仪', '金箓十回度人午朝开收仪', '金箓十回度人晚朝开收仪']) {
    ok(srcOf('yanqin').includes(`《${t}》`), `查禽星注册表出处含《${t}》`);
  }
  const yt = yanqinText(ent, '').text;
  ok(yt.includes('灵宝无量度人上品妙经符图（宋刘元道）') && yt.includes('太上三五傍救醮五帝断殟仪') && yt.includes('金箓十回度人早朝开收仪'), '查禽星出料带三书新证');
  ok(yt.includes('28/28'), '查禽星出料带 28/28 对拍');
}

/* ---------- 7. 未接入候选不硬挂引用 ---------- */
{
  const srcs = FEATURES.map((f) => f.source || '').join('\n');
  const NOT_CITED = [
    // 易学注疏 22 部（无现行规则表，或仅驳论/泛论/卦变/大衍筮法未实现）
    '周易传义大全', '周易函书约存', '周易孔义集说', '周易程朱传义折衷', '周易会通', '周易玩辞困学记',
    '御纂周易折中', '周易辨画', '周易传注', '增补郑氏周易', '周易述', '周易要义', '周易章句外编',
    '周易浅述', '古周易订诂', '周易本义集成', '周易义海撮要', '周易卦爻经传训解', '周易总义',
    '诚斋易传', '周易窥余', '周易集说',
    // 道藏斋仪/醮仪/忏仪/符箓 17 部（无逐条规则表；五方纹缯色数异说不并入；四宿/部分表不硬挂）
    '洞神三皇七十二君斋方忏仪', '金箓大斋宿启仪', '玉箓资度宿启仪', '太上消灾祈福醮仪',
    '伏魔经坛谢恩醮仪', '正一法文经护国醮海品',
    '太上灵宝玉匮明真大斋言功仪', '太上灵宝玉匮明真斋忏方仪', '太上灵宝玉匮明真大斋忏方仪',
    '太上慈悲道场灭罪水忏', '太上正一朝天三八谢罪法忏', '黄箓五老悼亡仪', '黄箓斋十天尊仪',
    '金箓解坛仪', '太上三皇宝斋神仙上录经',
    // 阴符经类（新核 1 部：无逐条规则表）
    '阴符发秘',
  ];
  eq(NOT_CITED.length, 38, '未接入候选共 38 部（原 40 部中金箓延寿设醮仪、受箓次第法信仪第三十二辑接入）');
  for (const t of NOT_CITED) {
    ok(!srcs.includes(`《${t}》`) && !srcs.includes(`《${t}·`), `未接入不硬挂：《${t}》不在功能出处`);
  }
  const CONNECTED = [
    '周易传义合订', '周易传义附录', '周易札记（明逯中立）', '周易玩辞集解', '皇极经世观物外篇衍义',
    '周易杭氏学', '周易阐真', '周易爻变易缊', '黄帝阴符经注',
    '太上三洞传授道德经紫虚箓拜表仪', '太上洞玄灵宝投简符文要诀',
    '灵宝无量度人上品妙经符图（宋刘元道）', '钟吕传道集', '灵宝净明院教师周真公起请画',
    '太上金柜玉镜延生洞玄烛幽忏', '太上三五傍救醮五帝断殟仪',
    '金箓十回度人早朝开收仪', '金箓十回度人午朝开收仪', '金箓十回度人晚朝开收仪',
    '玄灵转经早朝行道仪', '玄灵转经午朝行道仪', '玄灵转经晚朝行道仪',
  ];
  for (const t of CONNECTED) ok(srcs.includes(`《${t}`), `新接入底本在功能出处：《${t}》`);
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('uncited-books-11.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
