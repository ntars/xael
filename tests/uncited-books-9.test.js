/**
 * tests/uncited-books-9.test.js —— 第二十九辑：道藏科仪/灯仪类残余候选逐条核对后的对拍
 *
 * 接入 4 部原被引为 0 的已入藏底本（均整书级引用，灯仪无篇名）：
 *   《东厨司命灯仪》→ 查干支五行（五方五帝灶君：天干五方 5/5、五组天干同五行 5/5、五色 5/5）
 *   《土司灯仪》→ 查宅方位（九宫星君：宫位配星数 9/9，星名 7/9；震三绿/巽四碧 碧绿互易 2 异文）
 *   《黄箓九巵灯仪》→ 查宅方位（九宫配卦 9/9 + 八卦纳支 8/8；九州分野 9 条仅记未接入）
 *   《上清十一大曜灯仪》→ 看星命（十一大曜名号 11/11 + 五德五行 5/5 + 五方 5/5）
 * 其余道藏科仪/灯仪/上清/阴符经候选（万灵灯仪、五显灵观大帝灯仪、上清符箓斋仪、黄帝阴符经及注疏等）
 * 逐类记明未接入原因，不硬挂引用（见 docs/EVIDENCE-MAP.md / docs/CALIBER-NOTES.md 第二十九辑节）。
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { FEATURES } from '../src/core/features/registry.js';
import { STARS, STAR_META } from '../src/core/geomancy/flying-stars.js';
import { SHAN_GUA, GUA_STAR } from '../src/core/zhaifa-fangwei/index.js';
import { GAN_WUXING } from '../src/core/ganzhi-wuxing/index.js';
import { STAR_WUXING, SHIYI_YAO, wangGongOf, shengKeBetween } from '../src/core/qizheng/index.js';
import { qizhengText, zhaifaFangweiText, ganzhiWuxingText } from '../src/core/features/render/extra.js';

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

const NUM = ['一', '二', '三', '四', '五', '六', '七', '八', '九'];
const ZHI = '子丑寅卯辰巳午未申酉戌亥';

/* ---------- 0. 《东厨司命灯仪》→ 查干支五行（五方五帝灶君 5/5） ---------- */
{
  const body = readBook('东厨司命灯仪');
  ok(body.includes('五方五帝灶君'), '东厨司命灯仪：五方五帝灶君原文在库');
  const rows = [...body.matchAll(/(东方|南方|西方|北方|中宫)([甲乙丙丁戊己庚辛壬癸]{2})([青赤白黑黄])帝/g)]
    .map((m) => [m[1], m[2], m[3]]);
  eq(rows.length, 5, '东厨司命灯仪：五方五帝灶君 5 条可解析');
  const FANG = { 东方: '东', 南方: '南', 西方: '西', 北方: '北', 中宫: '中' };
  const FANG_GAN = { 东: '甲乙', 南: '丙丁', 西: '庚辛', 北: '壬癸', 中: '戊己' };
  const FANG_SE = { 东: '青', 南: '赤', 西: '白', 北: '黑', 中: '黄' };
  const WX_SE = { 木: '青', 火: '赤', 金: '白', 水: '黑', 土: '黄' };
  let ganSame = 0, wxSame = 0, seSame = 0;
  for (const [fang, gan, se] of rows) {
    const f = FANG[fang];
    if (FANG_GAN[f] === gan) ganSame += 1;
    if (GAN_WUXING[gan[0]] === GAN_WUXING[gan[1]]) wxSame += 1;
    if (WX_SE[GAN_WUXING[gan[0]]] === se && FANG_SE[f] === se) seSame += 1;
  }
  eq(ganSame, 5, '东厨司命灯仪：天干五方 5/5（甲乙东、丙丁南、庚辛西、壬癸北、戊己中）');
  eq(wxSame, 5, '东厨司命灯仪：五组天干同五行 5/5 与 GAN_WUXING 相符');
  eq(seSame, 5, '东厨司命灯仪：五色 5/5 与五行正色及五方相符');

  const f = FEATURES.find((x) => x.key === 'ganzhi-wuxing');
  ok(f && f.source.includes('《东厨司命灯仪》'), '查干支五行注册表出处含《东厨司命灯仪》');
  const out = ganzhiWuxingText({}, '干支五行 甲').text;
  ok(out.includes('东厨司命灯仪'), '查干支五行出料带《东厨司命灯仪》五方五帝参证');
  ok(out.includes('5/5'), '查干支五行出料带 5/5 对拍数');
}

/* ---------- 1. 《土司灯仪》→ 查宅方位（九宫星君 宫位配星 9/9） ---------- */
{
  const body = readBook('土司灯仪');
  ok(body.includes('九宫') || body.includes('星君'), '土司灯仪：九宫星君原文在库');
  const map = {};
  for (const m of body.matchAll(/(?:东方|东南方|南方|西南方|西方|西北方|北方|东北方)\s*([震巽离坤兑乾坎艮])宫[^。\n]{0,6}?([一二三四五六七八九][白黑碧绿黄紫赤])星君/g)) {
    if (!map[m[1]]) map[m[1]] = m[2];
  }
  const zhong = body.match(/中宫[^。\n]{0,6}?([一二三四五六七八九][白黑碧绿黄紫赤])星君/);
  if (zhong) map['中'] = zhong[1];
  eq(Object.keys(map).length, 9, '土司灯仪：九宫星君 9 宫可解析');
  let gongSame = 0, nameSame = 0;
  const diff = [];
  for (const [gua, star] of Object.entries(map)) {
    const n = NUM.indexOf(star[0]);
    const canon = STARS[n];
    if (canon && STAR_META[canon].宫 === gua) gongSame += 1;
    if (star === canon) nameSame += 1; else diff.push([gua, star, canon]);
  }
  eq(gongSame, 9, '土司灯仪：九宫星君宫位配星数 9/9 与 STAR_META 相符');
  eq(nameSame, 7, '土司灯仪：星名 7/9 与通行三碧四绿同');
  eq(diff.sort(), [['巽', '四碧', '四绿'], ['震', '三绿', '三碧']].sort(), '土司灯仪：震三绿/巽四碧与通行三碧/四绿碧绿互易（照录不并入）');
  ok(body.includes('二炁星君') && body.includes('二黑星君'), '土司灯仪：坤宫小标题二炁星君讹字照录（正文二黑星君）');
  eq([GUA_STAR.震.星, GUA_STAR.巽.星], ['三碧', '四绿'], '查宅方位 GUA_STAR 仍依通行三碧四绿（异文不并入）');

  const f = FEATURES.find((x) => x.key === 'zhaifa-fangwei');
  ok(f && f.source.includes('《土司灯仪》'), '查宅方位注册表出处含《土司灯仪》');
  ok(zhaifaFangweiText({}, '宅法举隅方位').text.includes('土司灯仪'), '查宅方位出料带《土司灯仪》九宫星君参证');
}

/* ---------- 2. 《黄箓九巵灯仪》→ 查宅方位（九宫配卦 9/9 + 八卦纳支 8/8） ---------- */
{
  const body = readBook('黄箓九巵灯仪');
  const seen = {};
  const list = [];
  for (const line of body.split('\n')) {
    const m = line.match(/(东方|东南方|南方|西南方|西方|西北方|北方|东北方|中央)灯照/);
    if (!m) continue;
    const gua = line.match(/([震巽离坤兑乾坎艮中])宫([子丑寅卯辰巳午未申酉戌亥]*)位?/);
    const num = line.match(/中照[^一二三四五六七八九]{0,16}?([一二三四五六七八九])宫([\u4e00-\u9fff]{2})分野/);
    if (!gua || !num || seen[gua[1]]) continue;
    seen[gua[1]] = true;
    list.push({ fang: m[1], gua: gua[1], zhi: gua[2], num: num[1], zhou: num[2] });
  }
  eq(list.length, 9, '黄箓九巵灯仪：九方灯照 9 条可解析');
  let gongSame = 0;
  for (const it of list) {
    const idx = STARS.findIndex((s) => STAR_META[s].宫 === it.gua);
    if (idx >= 0 && NUM[idx] === it.num) gongSame += 1;
  }
  eq(gongSame, 9, '黄箓九巵灯仪：九宫配卦 9/9（震三宫/巽四宫/离九宫/坤二宫/兑七宫/乾六宫/坎一宫/艮八宫/中五宫）');
  const ZHI_SET = new Set(ZHI.split(''));
  let zhiSame = 0;
  for (const it of list) {
    if (it.gua === '中') continue;
    const expect = SHAN_GUA[it.gua].filter((c) => ZHI_SET.has(c)).join('');
    if ([...it.zhi].sort().join('') === [...expect].sort().join('')) zhiSame += 1;
  }
  eq(zhiSame, 8, '黄箓九巵灯仪：八卦纳支 8/8 与 SHAN_GUA 相符（坤作申未，同集）');
  const zhou = Object.fromEntries(list.map((it) => [it.num, it.zhou]));
  eq([zhou['一'], zhou['二'], zhou['三'], zhou['四'], zhou['五']], ['冀州', '荆州', '青州', '徐州', '豫州'], '黄箓九巵灯仪：一宫冀/二宫荆/三宫青/四宫徐/五宫豫');
  eq([zhou['六'], zhou['七'], zhou['八'], zhou['九']], ['雍州', '梁州', '兖州', '扬州'], '黄箓九巵灯仪：六宫雍/七宫梁/八宫兖/九宫扬');

  const f = FEATURES.find((x) => x.key === 'zhaifa-fangwei');
  ok(f && f.source.includes('《黄箓九巵灯仪》'), '查宅方位注册表出处含《黄箓九巵灯仪》');
  ok(zhaifaFangweiText({}, '宅法举隅方位').text.includes('黄箓九巵灯仪'), '查宅方位出料带《黄箓九巵灯仪》九宫配卦参证');
}

/* ---------- 3. 《上清十一大曜灯仪》→ 看星命（十一大曜名号 11/11 + 五德五行 5/5） ---------- */
{
  const body = readBook('上清十一大曜灯仪');
  ok(body.includes('列布十有一曜'), '上清十一大曜灯仪：十有一曜原文在库');
  const lines = body.split('\n').filter((l) => /臣众等志心皈命/.test(l));
  eq(lines.length, 11, '上清十一大曜灯仪：十一大曜名号 11 条可解析');
  const NAME_STAR = [
    ['太阳', '日'], ['太阴', '月'], ['岁星', '木'], ['荧惑', '火'], ['太白', '金'],
    ['辰星', '水'], ['镇星', '土'], ['罗睺', '罗'], ['计都', '计'], ['紫炁', '气'], ['月孛', '孛'],
  ];
  let nameSame = 0;
  for (const [name, star] of NAME_STAR) {
    const hit = name === '罗睺' ? lines.some((l) => l.includes('罗□隐曜星君')) : lines.some((l) => l.includes(name));
    if (hit && SHIYI_YAO[name] && SHIYI_YAO[name].星 === star && STAR_WUXING[star]) nameSame += 1;
  }
  eq(nameSame, 11, '上清十一大曜灯仪：十一大曜名号 11/11 与七政四余相配');
  eq(Object.keys(SHIYI_YAO).length, 11, 'SHIYI_YAO 表 11 曜齐全');
  ok(body.includes('罗□隐曜星君'), '上清十一大曜灯仪：底本「罗□隐曜」缺字照录');

  const WU_DE = { 木德岁星: ['岁星', '木'], 火德荧惑: ['荧惑', '火'], 金德太白: ['太白', '金'], 水德辰星: ['辰星', '水'], 土德地候镇星: ['镇星', '土'] };
  let deSame = 0;
  for (const [phrase, [name, star]] of Object.entries(WU_DE)) {
    if (body.includes(phrase) && STAR_WUXING[star] === phrase[0]) deSame += 1;
  }
  eq(deSame, 5, '上清十一大曜灯仪：五德五行 5/5 与 STAR_WUXING 相符');
  const WU_FANG = { 东方木德: ['木', '岁星'], 南方火德: ['火', '荧惑'], 西方金德: ['金', '太白'], 北方水德: ['水', '辰星'], 中央土德: ['土', '镇星'] };
  eq(Object.entries(WU_FANG).filter(([k, [wx, name]]) => body.includes(k) && SHIYI_YAO[name].方 === k[0] && SHIYI_YAO[name].德 === wx).length, 5, '上清十一大曜灯仪：五方 5/5（东木/南火/西金/北水/中土）');

  eq(wangGongOf('岁星').star, '木', '看星命：岁星别名木（七政旺宫可查）');
  eq(wangGongOf('荧惑').宫, '丑', '看星命：荧惑别名火，旺丑宫');
  eq(shengKeBetween('岁星', '荧惑'), '生', '看星命：岁星（木）生荧惑（火）');

  const f = FEATURES.find((x) => x.key === 'qizheng');
  ok(f && f.source.includes('《上清十一大曜灯仪》'), '看星命注册表出处含《上清十一大曜灯仪》');
  const out = qizhengText({ date: { year: 2024, month: 2, day: 10 }, time: { hour: 12 }, gender: 'male' }, '张 孛 火').text;
  ok(out.includes('上清十一大曜灯仪') && out.includes('11/11'), '看星命出料带《上清十一大曜灯仪》十一大曜 11/11');
  ok(out.includes('证据档：B') && !out.includes('证据档：A'), '看星命出料维持 B 不夸大升 A');
}

/* ---------- 4. 覆盖与未接入：4 部新入引；其余候选不硬挂 ---------- */
{
  const srcs = FEATURES.map((f) => f.source || '').join('\n');
  for (const t of ['东厨司命灯仪', '土司灯仪', '黄箓九巵灯仪', '上清十一大曜灯仪']) {
    ok(srcs.includes(`《${t}》`), `注册表已引用《${t}》`);
  }
  // 未接入候选维持零引用：不在任何功能出处里出现（不硬挂）
  const NOT_CITED = [
    '万灵灯仪', '五显灵观大帝灯仪', '三官灯仪', '九天三茅司命仙灯仪', '北斗七元星灯仪', '北斗本命延寿灯仪',
    '南斗延寿灯仪', '玄帝灯仪', '玉皇十七慈光灯仪', '慈明瑞象灯仪', '正一殟司辟毒神灯仪',
    '黄箓九阳梵炁灯仪', '黄箓五苦轮灯仪', '黄箓破狱灯仪',
    '上清佩符文诀', '上清六甲祈祷秘法', '上清天宝斋初夜仪', '上清洞玄明灯上经', '上清洞真元经五籍符',
    '上清琼宫灵飞六甲左右上符', '上清琼宫灵飞六甲箓', '上清紫微帝君南极元君玉经宝诀', '上清辖落七元符',
    '太上上清禳灾延寿宝忏', '黄帝阴符经', '阴符经三皇玉诀', '阴符经讲义',
  ];
  for (const t of NOT_CITED) ok(!srcs.includes(`《${t}》`), `未接入不硬挂：《${t}》不在功能出处`);
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('uncited-books-9.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
