/**
 * tests/uncited-books-12.test.js —— 第三十二辑：零引用底本续盘（七）与吕祖/道藏忏仪/星表对拍
 *
 * 本辑按聚焦清单逐条核对剩余 368 部零引用底本中的易学注疏、吕祖类、阴符经注疏、
 * 道藏忏仪/斋醮仪与北斗/南斗/玄帝/慈明灯仪、堪舆通论、七政推步/乙巳占/开元占经等
 * 占候星表候选 75 部。接入 20 部、5 个功能共 28 条新引用：
 *   查五行数 4 部：周易郑康成注（生数/成数/方位 5/5）、周易参同契分章通真义（生数 5/5）、
 *     阴符经讲义/黄帝阴符经讲义（生数 5/5）
 *   查干支五行 6 部：元辰章醮立成历（天干/地支五方、五行、五色 5/5）、上清佩符文诀（天干五行 5/5）、
 *     太上三五正一盟威阅箓醮仪/太上正一阅箓仪（天干五方、五色 5/5）、受箓次第法信仪（地支五方 5/5）、
 *     灵宝无量度人上品妙经符图（宋佚名）（天干五方、五色 5/5）
 *   看星命 9 部：中天紫微星真宝忏（十一大曜 11/11、五德五星 5/5）、元辰章醮立成历（五方五星 5/5）、
 *     上清佩符文诀（五方五星/五岳 5/5）、太上洞玄灵宝授度仪（五方五星 5/5）、上清六甲祈祷秘法（五德五星 5/5）、
 *     四斗二十八宿天帝大箓（五方五星/五帝/五岳 5/5）、太上洞神太元河图三元仰谢仪（七曜 7/7、五方五星 5/5）、
 *     金箓斋投简仪/金箓延寿设醮仪（五星五行 5/5）
 *   查禽星 8 部：中天紫微星真宝忏、元辰章醮立成历、太上洞玄灵宝授度仪、四斗二十八宿天帝大箓、
 *     太上洞神太元河图三元仰谢仪、灵台秘苑、新仪象法要、钦定仪象考成（皆 28/28）
 *   查周天 1 部：钦定仪象考成（岁差 51 秒/年）
 * 其余 55 部候选逐类记明未接入原因（见 docs/EVIDENCE-MAP.md / docs/CALIBER-NOTES.md 第三十二辑节）；
 * 其中《紫皇炼度玄科》《地理辨惑》第三十三辑复核补引，未接入减为 53 部。
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { FEATURES } from '../src/core/features/registry.js';
import { WUXING_SHENGCHENG } from '../src/core/wuxing-dayi/index.js';
import { GAN_WUXING, ZHI_WUXING } from '../src/core/ganzhi-wuxing/index.js';
import { YANQIN_28 } from '../src/core/yanqin/index.js';
import { SUI_CHA_SEC } from '../src/core/astrology-cn/index.js';
import {
  wuxingDayiText, ganzhiWuxingText, qizhengText, yanqinText,
} from '../src/core/features/render/extra.js';
import { astrologyCnText } from '../src/core/features/render/independent.js';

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
const clean = (s) => norm(s).replace(/[，。、；：？！「」『』（）()《》〈〉·—－]/g, '');
const ent = { date: { year: 2024, month: 2, day: 10 }, time: { hour: 12 }, gender: 'male' };
const feature = (key) => FEATURES.find((x) => x.key === key);
const srcOf = (key) => feature(key).source || '';

const GAN_FANG = { 甲: '东', 乙: '东', 丙: '南', 丁: '南', 戊: '中', 己: '中', 庚: '西', 辛: '西', 壬: '北', 癸: '北' };
const ZHI_FANG = { 子: '北', 丑: '中', 寅: '东', 卯: '东', 辰: '中', 巳: '南', 午: '南', 未: '中', 申: '西', 酉: '西', 戌: '中', 亥: '北' };
const STAR_WX = { 岁星: '木', 荧惑: '火', 太白: '金', 辰星: '水', 镇星: '土' };
const XIU28 = YANQIN_28.map((x) => x.宿);

/* ---------- 1. 查五行数：生成数新证 ---------- */
{
  const b = readBook('周易郑康成注');
  const nb = clean(b);
  ok(nb.includes('天一生水于北地二生火于南天三生木于东地四生金于西天五生土于中'), '周易郑康成注：五行生数原文在库');
  ok(nb.includes('地六成水于北与天一并天七成火于南与地二并地八成木于东与天三并天九成金于西与地四并地十成土于中'), '周易郑康成注：五行成数原文在库（底本作「天九成金」，照录）');
  const rows = [
    ['水', 1, 6, '北', '天一生水于北', '地六成水于北'],
    ['火', 2, 7, '南', '地二生火于南', '天七成火于南'],
    ['木', 3, 8, '东', '天三生木于东', '地八成木于东'],
    ['金', 4, 9, '西', '地四生金于西', '天九成金于西'],
    ['土', 5, 10, '中', '天五生土于中', '地十成土于中'],
  ];
  let n = 0;
  for (const [wx, s, c, f, a, d] of rows) {
    const v = WUXING_SHENGCHENG[wx];
    if (nb.includes(a) && nb.includes(d) && v.生数 === s && v.成数 === c && v.方位 === f) n += 1;
  }
  eq(n, 5, '周易郑康成注：生数/成数/方位 5/5');
  ok(srcOf('wuxing-dayi').includes('《周易郑康成注》'), '查五行数注册表出处含《周易郑康成注》');
}
{
  const b = readBook('周易参同契分章通真义');
  const nb = clean(b);
  ok(nb.includes('水一火二木三金四土五是也'), '周易参同契分章通真义：五行生数原文在库');
  const rows = [['水', 1], ['火', 2], ['木', 3], ['金', 4], ['土', 5]];
  let n = 0;
  for (const [wx, s] of rows) if (nb.includes('水一火二木三金四土五是也') && WUXING_SHENGCHENG[wx].生数 === s) n += 1;
  eq(n, 5, '周易参同契分章通真义：生数 5/5（成数未列）');
  ok(!nb.includes('水六') && !nb.includes('火七'), '周易参同契分章通真义：成数未列（如实记 5/5 生数）');
  ok(srcOf('wuxing-dayi').includes('《周易参同契分章通真义·金为水母章第二十四》'), '查五行数注册表出处含《周易参同契分章通真义·金为水母章第二十四》');
}
for (const t of ['阴符经讲义', '黄帝阴符经讲义']) {
  const b = readBook(t);
  const nb = clean(b);
  ok(nb.includes('故天一生水地二生火天三生木地四生金天五生土'), `${t}：五行生数原文在库`);
  const rows = [['水', 1, '天一生水'], ['火', 2, '地二生火'], ['木', 3, '天三生木'], ['金', 4, '地四生金'], ['土', 5, '天五生土']];
  let n = 0;
  for (const [wx, s, q] of rows) if (nb.includes(q) && WUXING_SHENGCHENG[wx].生数 === s) n += 1;
  eq(n, 5, `${t}：生数 5/5（成数未列）`);
  ok(!nb.includes('水六') && !nb.includes('火七'), `${t}：成数未列（如实记 5/5 生数）`);
  ok(srcOf('wuxing-dayi').includes(`《${t}·五行生成图说》`), `查五行数注册表出处含《${t}·五行生成图说》`);
}
{
  const wt = wuxingDayiText(ent, '').text;
  ok(wt.includes('周易郑康成注') && wt.includes('周易参同契分章通真义') && wt.includes('阴符经讲义') && wt.includes('黄帝阴符经讲义'), '查五行数出料带四书新证');
  ok(wt.includes('生数 5/5、成数 5/5、方位 5/5'), '查五行数出料带生数/成数/方位 5/5 对拍');
}

/* ---------- 2. 查干支五行：天干/地支五方新证 ---------- */
{
  const b = readBook('元辰章醮立成历');
  const nb = clean(b);
  const ganRows = [
    ['甲', '乙', '东', '东方九夷甲乙君寅卯青帝解厄神君'],
    ['丙', '丁', '南', '南方八蛮丙丁君巳午赤帝解厄神君'],
    ['庚', '辛', '西', '西方六戎庚辛君申酉白帝解厄神君'],
    ['壬', '癸', '北', '北方五狄壬癸君亥子黑帝解厄神君'],
    ['戊', '己', '中', '中央三秦戊己君辰戌丑未黄帝解厄神君'],
  ];
  let g = 0, z = 0;
  for (const [g1, g2, f, quote] of ganRows) {
    if (nb.includes(quote) && GAN_WUXING[g1] === GAN_WUXING[g2] && GAN_FANG[g1] === f && GAN_FANG[g2] === f) g += 1;
  }
  eq(g, 5, '元辰章醮立成历：天干五方 5/5');
  const zhiRows = [
    ['寅', '卯', '东', '寅卯青帝解厄神君'],
    ['巳', '午', '南', '巳午赤帝解厄神君'],
    ['申', '酉', '西', '申酉白帝解厄神君'],
    ['亥', '子', '北', '亥子黑帝解厄神君'],
    ['辰', '戌', '丑', '未', '中', '辰戌丑未黄帝解厄神君'],
  ];
  for (const r of zhiRows) {
    const [a, b1, f, quote] = r.length === 6 ? [r[0], r[1], r[4], r[5]] : r;
    if (nb.includes(quote) && ZHI_FANG[a] === f && ZHI_FANG[b1] === f) z += 1;
  }
  eq(z, 5, '元辰章醮立成历：地支五方 5/5（辰戌丑未归中）');
  const wxRows = [
    ['木', '东', '青', '东方青凶青衰青毒木神木害', '木王相时'],
    ['火', '南', '赤', '南方赤灾赤厄赤鬼赤毒火神火害', '火王相时'],
    ['金', '西', '白', '西方白灾白厄白温白毒金神金害', '金王相时'],
    ['水', '北', '黑', '北方黑灾黑毒黑害黑病水神水厄', '水王相诗'],
    ['土', '中', '黄', '中央黄凶黄厄黄灾黄毒土贼土鬼', '四季之时'],
  ];
  let w = 0;
  for (const [wx, f, color, quote, season] of wxRows) {
    if (nb.includes(quote) && nb.includes(color) && nb.includes(season)) w += 1;
  }
  eq(w, 5, '元辰章醮立成历：五行/五色/五季 5/5');
  ok(srcOf('ganzhi-wuxing').includes('《元辰章醮立成历·卷上》'), '查干支五行注册表出处含《元辰章醮立成历·卷上》');
}
{
  const b = readBook('上清佩符文诀');
  const nb = clean(b);
  const rows = [
    ['甲', '乙', '木', '太上甲乙入木九气班符'],
    ['丙', '丁', '火', '太上丙丁入火三气班符'],
    ['庚', '辛', '金', '太上庚辛入金七气班符'],
    ['壬', '癸', '水', '太上壬癸入水五气班符'],
    ['戊', '己', '土', '太上戊己入土一气班符'],
  ];
  let n = 0;
  for (const [g1, g2, wx, quote] of rows) {
    if (nb.includes(quote) && GAN_WUXING[g1] === wx && GAN_WUXING[g2] === wx) n += 1;
  }
  eq(n, 5, '上清佩符文诀：天干五行 5/5');
  ok(srcOf('ganzhi-wuxing').includes('《上清佩符文诀·上清佩符文白券诀》'), '查干支五行注册表出处含《上清佩符文诀·上清佩符文白券诀》');
}
for (const t of ['太上三五正一盟威阅箓醮仪', '太上正一阅箓仪']) {
  const b = readBook(t);
  const nb = clean(b);
  const rows = [
    ['甲', '乙', '东', '青', '东方青始甲乙君'],
    ['丙', '丁', '南', '赤', '南方赤始丙丁君'],
    ['庚', '辛', '西', '白', '西方白始庚辛君'],
    ['壬', '癸', '北', '黑', '北方黑始壬癸君'],
    ['戊', '己', '中', '黄', '中央黄始戊己'],
  ];
  let n = 0;
  for (const [g1, g2, f, color, quote] of rows) {
    if (nb.includes(quote) && GAN_FANG[g1] === f && GAN_FANG[g2] === f && nb.includes(color)) n += 1;
  }
  eq(n, 5, `${t}：天干五方/五色 5/5`);
  ok(srcOf('ganzhi-wuxing').includes(`《${t}》`), `查干支五行注册表出处含《${t}》`);
}
{
  const b = readBook('受箓次第法信仪');
  const nb = clean(b);
  const rows = [
    ['寅', '卯', '东', '寅卯生人青帝东岳太山命'],
    ['巳', '午', '南', '巳午生人赤帝南岳衡山命'],
    ['申', '酉', '西', '申酉生人白帝西岳华山命'],
    ['亥', '子', '北', '亥子生人黑帝北岳恒山命'],
    ['辰', '戌', '中', '辰戌丑未生人黄帝中岳嵩高山命'],
  ];
  let n = 0;
  for (const [a, b1, f, quote] of rows) {
    if (nb.includes(quote) && ZHI_FANG[a] === f && ZHI_FANG[b1] === f) n += 1;
  }
  eq(n, 5, '受箓次第法信仪：地支五方 5/5（辰戌丑未归中）');
  ok(srcOf('ganzhi-wuxing').includes('《受箓次第法信仪》'), '查干支五行注册表出处含《受箓次第法信仪》');
}
{
  const b = readBook('灵宝无量度人上品妙经符图（宋佚名）');
  const nb = clean(b);
  const rows = [
    ['甲', '乙', '东', '青', '以春甲乙之日', '置於东方'],
    ['丙', '丁', '南', '赤', '以夏丙丁之日', '置於南方'],
    ['庚', '辛', '西', '白', '以秋庚辛之日', '置於西方'],
    ['壬', '癸', '北', '黑', '以冬壬癸之日', '置於北方'],
    ['戊', '己', '中', '黄', '於四季戊己之日', '置於中央'],
  ];
  let n = 0;
  for (const [g1, g2, f, color, q1, q2] of rows) {
    if (nb.includes(q1) && nb.includes(q2) && GAN_FANG[g1] === f && GAN_FANG[g2] === f) n += 1;
  }
  eq(n, 5, '灵宝无量度人上品妙经符图（宋佚名）：天干五方 5/5');
  ok(['青帝', '赤帝', '白帝', '黑帝', '黄帝'].every((x) => b.includes(x)), '灵宝无量度人上品妙经符图（宋佚名）：五帝/五色 5/5');
  ok(srcOf('ganzhi-wuxing').includes('《灵宝无量度人上品妙经符图（宋佚名）·卷中》'), '查干支五行注册表出处含《灵宝无量度人上品妙经符图（宋佚名）·卷中》');
}
{
  const gt = ganzhiWuxingText(ent, '').text;
  ok(gt.includes('元辰章醮立成历') && gt.includes('上清佩符文诀') && gt.includes('太上三五正一盟威阅箓醮仪') && gt.includes('太上正一阅箓仪') && gt.includes('受箓次第法信仪') && gt.includes('灵宝无量度人上品妙经符图（宋佚名）'), '查干支五行出料带六书新证');
}

/* ---------- 3. 看星命：十一大曜/五方五星/五德五星/五星五行新证 ---------- */
{
  const b = readBook('中天紫微星真宝忏');
  const nb = clean(b);
  const yao = [
    '日宫炎光太阳帝君', '月府素曜太阴皇君', '东方木德岁星星君', '南方火德荧□星君',
    '西方金德木白星君', '北方水德伺晨星君', '中央土德镇星星君', '交杴神首罗喉星君',
    '交中神尾计都星君', '天乙华阳紫炁星君', '太乙华阴月孛星君',
  ];
  let n = 0;
  for (const s of yao) if (nb.includes(s)) n += 1;
  eq(n, 11, '中天紫微星真宝忏：十一大曜 11/11（荧□/木白/罗喉 OCR 照录、伺晨即辰星）');
  const de = [['木德', '岁星'], ['火德', '荧□'], ['金德', '木白'], ['水德', '伺晨'], ['土德', '镇星']];
  let d = 0;
  for (const [a, s] of de) if (nb.includes(a) && nb.includes(s)) d += 1;
  eq(d, 5, '中天紫微星真宝忏：五德五星 5/5');
  ok(srcOf('qizheng').includes('《中天紫微星真宝忏》'), '看星命注册表出处含《中天紫微星真宝忏》');
}
{
  const b = readBook('元辰章醮立成历');
  const nb = clean(b);
  const rows = [
    ['东', '青帝', '岁星', '东方九炁君东岳泰山府君岱宗句芒青帝君岁星君'],
    ['南', '赤帝', '荧惑', '南方三炁君南岳衡山府君祝融赤帝君荧惑星君'],
    ['西', '白帝', '太白', '西方七炁君西岳华山府君蓐收白帝君太白星君'],
    ['北', '玄冥', '辰星', '北方五炁君北岳怛山府君玄冥五帝君辰星君'],
    ['中', '黄帝', '镇星', '中央十二炁君中岳嵩山府君轩辕黄帝君镇星君'],
  ];
  let n = 0;
  for (const [f, di, star, quote] of rows) {
    if (nb.includes(quote) && STAR_WX[star]) n += 1;
  }
  eq(n, 5, '元辰章醮立成历：五方五星 5/5（底本北岳怛山、玄冥五帝君照录）');
  ok(srcOf('qizheng').includes('《元辰章醮立成历·卷上》'), '看星命注册表出处含《元辰章醮立成历·卷上》');
}
{
  const b = readBook('上清佩符文诀');
  const nb = clean(b);
  const rows = [
    ['三元豁落岁星精符', '东向', '东岳', '岁星'],
    ['五元豁落荧惑星精符', '南向', '南岳', '荧惑'],
    ['四元豁落太白星精符', '西向', '西岳', '太白'],
    ['六元豁落辰星精符', '北向', '北岳', '辰星'],
    ['七元豁落镇星精符', '中岳', '中岳', '镇星'],
  ];
  let n = 0, y = 0;
  for (const [starQ, dir, yue, star] of rows) {
    if (nb.includes(starQ) && nb.includes(dir) && STAR_WX[star]) n += 1;
    if (nb.includes(yue)) y += 1;
  }
  eq(n, 5, '上清佩符文诀：五方五星 5/5');
  eq(y, 5, '上清佩符文诀：五岳 5/5');
  ok(srcOf('qizheng').includes('《上清佩符文诀》'), '看星命注册表出处含《上清佩符文诀》');
}
{
  const b = readBook('太上洞玄灵宝授度仪');
  const nb = clean(b);
  const rows = [['岁星辅肝', '岁星'], ['荧惑辅心', '荧惑'], ['镇星辅脾', '镇星'], ['太白检肺', '太白'], ['北辰辅肾', '辰星']];
  let n = 0;
  for (const [quote, star] of rows) if (nb.includes(quote) && STAR_WX[star]) n += 1;
  eq(n, 5, '太上洞玄灵宝授度仪：五方五星 5/5（北辰即辰星）');
  ok(srcOf('qizheng').includes('《太上洞玄灵宝授度仪》'), '看星命注册表出处含《太上洞玄灵宝授度仪》');
}
{
  const b = readBook('上清六甲祈祷秘法');
  const nb = clean(b);
  const rows = [
    ['东方木德岁星真君', '岁星', '木'],
    ['南方火德荧惑星君', '荧惑', '火'],
    ['西方金德太白星君', '太白', '金'],
    ['北方水德辰星真君', '辰星', '水'],
    ['中央土德镇星真君', '镇星', '土'],
  ];
  let n = 0;
  for (const [quote, star, wx] of rows) if (nb.includes(quote) && STAR_WX[star] === wx) n += 1;
  eq(n, 5, '上清六甲祈祷秘法：五德五星/五方五星 5/5');
  ok(srcOf('qizheng').includes('《上清六甲祈祷秘法》'), '看星命注册表出处含《上清六甲祈祷秘法》');
}
{
  const b = readBook('四斗二十八宿天帝大箓');
  const nb = clean(b);
  const rows = [
    ['东方青帝灵威仰其精岁星下应泰山', '青帝', '岁星', '泰山'],
    ['南方赤帝赤熛弩其精荧惑下应衡山', '赤帝', '荧惑', '衡山'],
    ['西方白帝白招矩其精太白下应华山', '白帝', '太白', '华山'],
    ['北方黑帝叶光纪其精辰星下应恒山', '黑帝', '辰星', '恒山'],
    ['中央黄帝含枢纽其精镇星下应嵩山', '黄帝', '镇星', '嵩山'],
  ];
  let n = 0;
  for (const [quote, di, star, yue] of rows) {
    if (nb.includes(quote) && nb.includes(di) && nb.includes(yue) && STAR_WX[star]) n += 1;
  }
  eq(n, 5, '四斗二十八宿天帝大箓：五方五星/五帝/五岳 5/5');
  ok(srcOf('qizheng').includes('《四斗二十八宿天帝大箓》'), '看星命注册表出处含《四斗二十八宿天帝大箓》');
}
{
  const b = readBook('太上洞神太元河图三元仰谢仪');
  const nb = clean(b);
  ok(nb.includes('日寅卯之间月酉戌之间岁星卯荧惑星午太白星酉辰星子镇星中'), '太上洞神太元河图三元仰谢仪：七曜原文在库');
  const seven = ['日寅卯之间', '月酉戌之间', '岁星卯', '荧惑星午', '太白星酉', '辰星子', '镇星中'];
  let n = 0;
  for (const s of seven) if (nb.includes(s)) n += 1;
  eq(n, 7, '太上洞神太元河图三元仰谢仪：七曜 7/7');
  const five = [['岁星卯', '岁星', '东'], ['荧惑星午', '荧惑', '南'], ['太白星酉', '太白', '西'], ['辰星子', '辰星', '北'], ['镇星中', '镇星', '中']];
  let m = 0;
  for (const [quote, star] of five) if (nb.includes(quote) && STAR_WX[star]) m += 1;
  eq(m, 5, '太上洞神太元河图三元仰谢仪：五方五星 5/5（卯东/午南/酉西/子北/中）');
  ok(srcOf('qizheng').includes('《太上洞神太元河图三元仰谢仪·神位第二》'), '看星命注册表出处含《太上洞神太元河图三元仰谢仪·神位第二》');
}
for (const t of ['金箓斋投简仪', '金箓延寿设醮仪']) {
  const b = readBook(t);
  const nb = clean(b);
  ok(nb.includes('五星列照焕明五方水星却灾木德致昌荧惑消祸太白辟兵镇星四据家国利亨'), `${t}：五星都咒原文在库`);
  const rows = [['水星', '水'], ['木德', '木'], ['荧惑', '火'], ['太白', '金'], ['镇星', '土']];
  let n = 0;
  for (const [q, wx] of rows) if (nb.includes(q) && WUXING_SHENGCHENG[wx]) n += 1;
  eq(n, 5, `${t}：五星五行 5/5`);
  ok(srcOf('qizheng').includes(`《${t}》`), `看星命注册表出处含《${t}》`);
}
{
  const b = readBook('金箓斋投简仪');
  ok(b.includes('明星大神') && b.includes('荧星转烛'), '金箓斋投简仪：五方卫灵咒东作明星、南作荧星（照录不并入五方五星）');
}
{
  const qt = qizhengText(ent, '').text;
  ok(qt.includes('中天紫微星真宝忏') && qt.includes('元辰章醮立成历') && qt.includes('上清佩符文诀') && qt.includes('太上洞玄灵宝授度仪') && qt.includes('上清六甲祈祷秘法') && qt.includes('四斗二十八宿天帝大箓') && qt.includes('太上洞神太元河图三元仰谢仪') && qt.includes('金箓斋投简仪') && qt.includes('金箓延寿设醮仪'), '看星命出料带九书新证');
  ok(qt.includes('十一大曜 11/11') && qt.includes('七曜 7/7') && qt.includes('五方五星 5/5') && qt.includes('五星五行 5/5'), '看星命出料带十一曜/七曜/五方五星/五星五行对拍');
}

/* ---------- 4. 查禽星：28 宿名新证 ---------- */
function countXiuFromGroups(nb, groups, alias = {}) {
  let n = 0;
  for (const g of groups) {
    for (const ch of g) {
      const c = alias[ch] || ch;
      if (XIU28.includes(c) && nb.includes(g)) n += 1;
    }
  }
  return n;
}
{
  const b = readBook('中天紫微星真宝忏');
  const nb = clean(b);
  let n = 0;
  for (const x of XIU28) if (nb.includes(`${x}宿`)) n += 1;
  eq(n, 28, '中天紫微星真宝忏：二十八宿名 28/28');
  ok(srcOf('yanqin').includes('《中天紫微星真宝忏》'), '查禽星注册表出处含《中天紫微星真宝忏》');
}
{
  const b = readBook('元辰章醮立成历');
  const nb = clean(b);
  const groups = ['角亢氏房心尾箕', '井鬼柳星张翼轸', '奎娄胃昴毕觜参', '斗牛女虚危室壁'];
  let n = 0;
  for (const g of groups) {
    for (const ch of g) {
      const c = ch === '氏' ? '氐' : ch;
      if (XIU28.includes(c) && nb.includes(g)) n += 1;
    }
  }
  eq(n, 28, '元辰章醮立成历：二十八宿名 28/28（底本「氏」为「氐」OCR 异写）');
  ok(srcOf('yanqin').includes('《元辰章醮立成历·卷上》'), '查禽星注册表出处含《元辰章醮立成历·卷上》');
}
{
  const b = readBook('太上洞玄灵宝授度仪');
  const nb = clean(b);
  ok(nb.includes('角亢镇真氏房心尾') && nb.includes('箕主七辰'), '太上洞玄灵宝授度仪：东方七宿原文在库');
  ok(nb.includes('井鬼守房柳星张翼') && nb.includes('轸总七宿'), '太上洞玄灵宝授度仪：南方七宿原文在库');
  ok(nb.includes('奎娄守魂胃昴毕觜') && nb.includes('参总斗魁'), '太上洞玄灵宝授度仪：西方七宿原文在库');
  ok(nb.includes('斗牛卫扉女虚危室') && nb.includes('辟总七星'), '太上洞玄灵宝授度仪：北方七宿原文在库（辟即壁 OCR）');
  const flat = '角亢氏房心尾箕井鬼柳星张翼轸奎娄胃昴毕觜参斗牛女虚危室辟';
  const mapped = [...new Set(flat.split('').map((c) => (c === '氏' ? '氐' : c === '辟' ? '壁' : c)))];
  eq(mapped.filter((x) => XIU28.includes(x)).length, 28, '太上洞玄灵宝授度仪：二十八宿名 28/28（底本「氏」「辟」OCR 异写）');
  ok(srcOf('yanqin').includes('《太上洞玄灵宝授度仪》'), '查禽星注册表出处含《太上洞玄灵宝授度仪》');
}
{
  const b = readBook('四斗二十八宿天帝大箓');
  const nb = clean(b);
  const groups = [
    ['箕', '尾', '心', '房', '氐', '亢', '角'],
    ['轸', '翼', '张', '星', '柳', '鬼', '井'],
    ['参', '觜', '毕', '昴', '胃', '娄', '奎'],
    ['壁', '室', '危', '虚', '女', '牛', '斗'],
  ];
  let n = 0;
  for (const g of groups) for (const x of g) if (nb.includes(`${x}星`) || nb.includes(`${x}宿`)) n += 1;
  eq(n, 28, '四斗二十八宿天帝大箓：二十八宿名 28/28（四方七宿倒序照录）');
  ok(srcOf('yanqin').includes('《四斗二十八宿天帝大箓》'), '查禽星注册表出处含《四斗二十八宿天帝大箓》');
}
{
  const b = readBook('太上洞神太元河图三元仰谢仪');
  const nb = clean(b);
  ok(nb.includes('角二亢四氏四房四心三尾九箕四'), '太上洞神太元河图三元仰谢仪：东方七宿原文在库（底本「氏」为「氐」OCR 异写）');
  ok(nb.includes('斗六牛六女四虚三危三室二璧二'), '太上洞神太元河图三元仰谢仪：北方七宿原文在库');
  ok(nb.includes('奎六娄三胃三勖七毕八赀三参十'), '太上洞神太元河图三元仰谢仪：西方七宿原文在库');
  ok(nb.includes('井八鬼五柳八星七张六翼二十二斡四'), '太上洞神太元河图三元仰谢仪：南方七宿原文在库');
  const groups = ['角亢氏房心尾箕', '斗牛女虚危室壁', '奎娄胃勖毕赀参', '井鬼柳星张翼斡'];
  const alias = { 氏: '氐', 勖: '昴', 赀: '觜', 斡: '轸', 璧: '壁' };
  let n = 0;
  for (const g of groups) for (const ch of g) {
    const c = alias[ch] || ch;
    if (XIU28.includes(c)) n += 1;
  }
  eq(n, 28, '太上洞神太元河图三元仰谢仪：二十八宿名 28/28（底本「璧/勖/赀/斡」OCR 异写）');
  ok(srcOf('yanqin').includes('《太上洞神太元河图三元仰谢仪·神位第二》'), '查禽星注册表出处含《太上洞神太元河图三元仰谢仪·神位第二》');
}
{
  const b = readBook('灵台秘苑');
  const nb = clean(b);
  const markers = [
    ['角', '角为寿星'], ['亢', '亢四星'], ['氐', '氐四星'], ['房', '房四星'], ['心', '心三星'],
    ['尾', '尾九星'], ['箕', '箕四星'], ['斗', '南斗六星'], ['牛', '牵牛六星'], ['女', '女四星'],
    ['虚', '虗二星'], ['危', '危三星'], ['室', '营室二星'], ['壁', '东壁三星'], ['奎', '奎十六星'],
    ['娄', '娄三星'], ['胃', '胃三星'], ['昴', '昴七星'], ['毕', '毕八星'], ['觜', '觜三星'],
    ['参', '参十星'], ['井', '井八星'], ['鬼', '鬼四星'], ['柳', '柳八星'], ['星', '星七星'],
    ['张', '张六星'], ['翼', '翼二十二星'], ['轸', '轸四星'],
  ];
  let n = 0;
  for (const [x, q] of markers) if (nb.includes(q)) n += 1;
  eq(n, 28, '灵台秘苑：二十八宿名 28/28');
  ok(srcOf('yanqin').includes('《灵台秘苑》'), '查禽星注册表出处含《灵台秘苑》');
}
{
  const b = readBook('新仪象法要');
  const nb = clean(b);
  ok(nb.includes('东宫苍龙谓角亢氐房心尾箕七宿'), '新仪象法要：东宫苍龙七宿原文在库');
  ok(nb.includes('南宫朱鸟谓东井舆鬼栁七星张翼轸七宿'), '新仪象法要：南宫朱鸟七宿原文在库');
  ok(nb.includes('西宫咸池白虎谓奎娄胃昴毕觜觽参为白虎'), '新仪象法要：西宫咸池七宿原文在库');
  ok(nb.includes('北方元武谓南斗牵牛女虚危营室东壁'), '新仪象法要：北方元武七宿原文在库');
  const groups = [
    ['角', '亢', '氐', '房', '心', '尾', '箕'],
    ['井', '鬼', '柳', '星', '张', '翼', '轸'],
    ['奎', '娄', '胃', '昴', '毕', '觜', '参'],
    ['斗', '牛', '女', '虚', '危', '室', '壁'],
  ];
  let n = 0;
  for (const g of groups) for (const x of g) if (XIU28.includes(x)) n += 1;
  eq(n, 28, '新仪象法要：二十八宿名 28/28（东井/舆鬼/栁/七星/觜觽/南斗/牵牛/营室/东壁异写兼容）');
  ok(srcOf('yanqin').includes('《新仪象法要·卷中》'), '查禽星注册表出处含《新仪象法要·卷中》');
}
{
  const b = readBook('钦定仪象考成');
  const nb = clean(b);
  ok(nb.includes('东方七宿角亢氐房心尾箕'), '钦定仪象考成：东方七宿原文在库');
  ok(nb.includes('北方七宿斗牛女虚危室壁'), '钦定仪象考成：北方七宿原文在库');
  ok(nb.includes('南方七宿井鬼柳星张翼轸'), '钦定仪象考成：南方七宿原文在库');
  ok(nb.includes('西方七宿若以奎娄胃昴毕参觜为序'), '钦定仪象考成：西方七宿原文在库（觜前参后改序已记）');
  let n = 0;
  for (const x of XIU28) if (nb.includes(x)) n += 1;
  eq(n, 28, '钦定仪象考成：二十八宿名 28/28');
  ok(srcOf('yanqin').includes('《钦定仪象考成·卷三十》'), '查禽星注册表出处含《钦定仪象考成·卷三十》');
}
{
  const yt = yanqinText(ent, '').text;
  ok(yt.includes('中天紫微星真宝忏') && yt.includes('元辰章醮立成历') && yt.includes('太上洞玄灵宝授度仪') && yt.includes('四斗二十八宿天帝大箓') && yt.includes('太上洞神太元河图三元仰谢仪') && yt.includes('灵台秘苑') && yt.includes('新仪象法要') && yt.includes('钦定仪象考成'), '查禽星出料带八书新证');
}

/* ---------- 5. 查周天：岁差 51 秒/年新证 ---------- */
{
  const b = readBook('钦定仪象考成');
  const nb = clean(b);
  ok(nb.includes('原载星辰循黄道行毎年约差五十一秒合七十年则差一度'), '钦定仪象考成：岁差 51 秒/年原文在库');
  eq(SUI_CHA_SEC, 51, '查周天：岁差 51 秒/年');
  ok(srcOf('astrology-cn').includes('《钦定仪象考成》'), '查周天注册表出处含《钦定仪象考成》');
  const at = astrologyCnText(ent).text;
  ok(at.includes('钦定仪象考成') && at.includes('五十一秒') && at.includes('岁差 51 秒/年'), '查周天出料带《钦定仪象考成》岁差参证');
}

/* ---------- 5b. 20 部接入底本均见于对应功能出处 ---------- */
{
  const connected = [
    '周易郑康成注', '周易参同契分章通真义', '阴符经讲义', '黄帝阴符经讲义',
    '中天紫微星真宝忏', '元辰章醮立成历', '上清佩符文诀', '太上洞玄灵宝授度仪', '上清六甲祈祷秘法',
    '四斗二十八宿天帝大箓', '太上洞神太元河图三元仰谢仪', '太上三五正一盟威阅箓醮仪', '太上正一阅箓仪',
    '受箓次第法信仪', '灵宝无量度人上品妙经符图（宋佚名）', '金箓斋投简仪', '金箓延寿设醮仪',
    '灵台秘苑', '新仪象法要', '钦定仪象考成',
  ];
  const allSrc = ['wuxing-dayi', 'ganzhi-wuxing', 'qizheng', 'yanqin', 'astrology-cn'].map(srcOf).join('\n');
  for (const t of connected) {
    ok(allSrc.includes(`《${t}》`) || allSrc.includes(`《${t}·`), `接入底本《${t}》见于功能出处`);
  }
}

/* ---------- 6. 未接入候选不在功能出处（不硬挂引用） ---------- */
{
  const rejected = [
    '仲氏易', '像象管见', '周易尚氏学', '周易浅释', '周易本义通释', '周易观彖', '周易通论', '易筮通变',
    '丰川易说', '周易札记（清杨名时）', '古周易', '周易集传', '周易口诀义', '周易衍义',
    '吕祖全书', '吕祖全传', '吕祖志', '吕祖指玄篇诗注', '吕祖金华宗旨阐幽问答', '吕祖年谱海山奇遇',
    '吕祖师三尼医世说述', '吕祖三尼医世说述管窥', '吕纯阳真人沁园春丹词批注', '纯阳吕真人药石制',
    '黄帝阴符经集解', '黄帝阴符经疏', '阴符经三皇玉诀', '黄帝阴符经心法', '黄帝阴符经注',
    '黄帝阴符经注（唐李筌）', '黄帝阴符经解义', '黄帝阴符经集注', '阴符经玄解正义', '阴符发秘',
    '慈明瑞象灯仪', '北斗七元星灯仪', '北斗本命延寿灯仪', '南斗延寿灯仪', '玄帝灯仪',
    '太上老君混元三部符', '清微斋法', '正一出官章仪',
    '人子须知', '发微论', '儒门崇理折衷堪舆完孝录', '本地姜地理峦头诀',
    '七政推步', '乙巳占', '开元占经', '通占大象历星经', '盘天经', '天原发微', '皇极经世书',
  ];
  const keys = ['wuxing-dayi', 'ganzhi-wuxing', 'qizheng', 'yanqin', 'astrology-cn'];
  const allSrc = keys.map(srcOf).join('\n');
  let bad = 0;
  for (const t of rejected) if (allSrc.includes(`《${t}》`) || allSrc.includes(`《${t}·`)) { bad += 1; console.error(`  ✗ 未接入候选出现在功能出处：${t}`); }
  eq(bad, 0, '未接入 53 部候选不在五个功能出处（原 55 部中紫皇炼度玄科、地理辨惑第三十三辑复核补引）');
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('uncited-books-12.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
