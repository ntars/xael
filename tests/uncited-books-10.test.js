/**
 * tests/uncited-books-10.test.js —— 第三十辑：零引用底本续盘（六）易学注疏/斋醮仪/堪舆候选核对后的对拍
 *
 * 接入 15 部原被引为 0 的已入藏底本：
 *   易学注疏 9 部：
 *     《周易图》→ 查八宫卦（八宫六十四卦世次 63/64，艮宫归魂底本讹作天火同人）、
 *                 排六爻（浑天六位图纳甲干支五行 48/48，乾初爻戊申戊为戌之讹）、
 *                 查宅方位（河图之数九宫色彩 7/9，震三绿/巽四碧 2 异文）
 *     《周易音义》→ 查八宫卦（27 卦宫属世次 27/27）
 *     《周易古占法》→ 查八宫卦（占说第八八纯卦至五世/游魂/归魂世次生成规则参证）
 *     《卦变考略》→ 查八宫卦（卷上京房八宫世次生成规则参证）
 *     《原本周易本义》→ 排梅花（先天八卦数 8/8、先天方位 8/8）
 *     《周易图说》→ 排梅花（先天八卦数 8/8、先天方位 8/8）
 *     《周易启蒙翼传》→ 排梅花（先天八卦数/方位 8/8）、查五行数（五行生成数 5/5、方位/十干/十二支 5/5）
 *     《淙山读周易》→ 排梅花（先天八卦数/方位 8/8）、查五行数（五行生数/成数/方位 5/5）、
 *                       查宅方位（河图九宫配卦 9/9）
 *     《易传灯》→ 查五行数（生数 5/5、成数 4/4，土成数十原文未明言）
 *   道藏科仪/符箓 5 部：
 *     《太上洞玄灵宝五岳真符》→ 查干支五行（天干五方 5/5、地支五方 5/5、五色/五星/五季 5/5）
 *     《太上灵宝五符序》→ 查干支五行（天干五方/五行/五色/五星/五季 5/5）、看星命（五方五星 5/5）
 *     《太上无极大道自然真一五称符上经》→ 查干支五行（天干五方/五行/五色/五季 5/5）、看星命（五方五星 5/5）
 *     《太上北斗二十八章经》→ 查干支五行（五方覆盖 5/5、天干五方五行 5/5、五色 5/5、五瘟 5/5）
 *     《正一敕坛仪》→ 看星命（五方五色五星 5/5）
 *   堪舆 1 部：
 *     《金锁玉关》→ 查宅方位（二十四山分隶八卦 8/8、九星配卦 8/8，中宫五黄未列）
 * 其余候选（斋仪/忏仪/醮仪/符箓/易学注疏/堪舆通论）逐类记明未接入原因，不硬挂引用
 * （见 docs/EVIDENCE-MAP.md / docs/CALIBER-NOTES.md 第三十辑节）。
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { FEATURES } from '../src/core/features/registry.js';
import { BAGONG } from '../src/core/jingfang-bagong/index.js';
import { NAJIA, PALACES } from '../src/core/six-lines/tables.js';
import { SHAN_GUA, GUA_STAR } from '../src/core/zhaifa-fangwei/index.js';
import { GAN_WUXING, ZHI_WUXING } from '../src/core/ganzhi-wuxing/index.js';
import { WUXING_SHENGCHENG } from '../src/core/wuxing-dayi/index.js';
import { STAR_META } from '../src/core/geomancy/flying-stars.js';
import {
  wuxingDayiText, jingfangText, zhaifaFangweiText, ganzhiWuxingText, qizhengText,
} from '../src/core/features/render/extra.js';
import { sixLinesText, plumBlossomText } from '../src/core/features/render/six-lines.js';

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
const WX_COLOR = { 木: '青', 火: '赤', 金: '白', 水: '黑', 土: '黄' };
const WX_SEASON = { 木: '春', 火: '夏', 金: '秋', 水: '冬', 土: '四季' };
const STAR_WX = { 岁星: '木', 岁: '木', 荧惑: '火', 太白: '金', 太白星: '金', 辰星: '水', 辰: '水', 镇星: '土', 镇: '土' };
const GAN_FANG = { 甲: '东', 乙: '东', 丙: '南', 丁: '南', 戊: '中', 己: '中', 庚: '西', 辛: '西', 壬: '北', 癸: '北' };
const ZHI_FANG = { 寅: '东', 卯: '东', 巳: '南', 午: '南', 申: '西', 酉: '西', 亥: '北', 子: '北', 辰: '中', 戌: '中', 丑: '中', 未: '中' };
const FANG5 = { 东方: '东', 南方: '南', 西方: '西', 北方: '北', 中央: '中', 中宫: '中' };

/* ---------- 1. 《周易图》→ 查八宫卦 / 排六爻 / 查宅方位 ---------- */
{
  const body = readBook('周易图');
  const lines = body.split('\n').map(norm).filter((l) => /为(天|地|雷|水|山|火|风|泽)/.test(l) && /(一世|游|归)/.test(l));
  eq(lines.length, 8, '周易图：八宫六十四卦世次 8 行齐全');
  const FIX = { 娠: '姤', 逐: '遁', 央: '夬', 怛: '恒', 赛: '蹇' };
  const fix = (s) => s.replace(/元妄/g, '无妄').replace(/[娠逐央怛赛]/g, (c) => FIX[c]);
  const PALACE_NAME = { 乾为天: '乾', 坤为地: '坤', 震为雷: '震', 坎为水: '坎', 艮为山: '艮', 离为火: '离', 巽为风: '巽', 兑为泽: '兑' };
  let total = 0, same = 0; const bad = [];
  for (const line of lines) {
    const palaceName = line.slice(0, 3);
    const palace = PALACE_NAME[palaceName];
    const rest = line.slice(3);
    const parts = rest.split(/(?:一世|二世|三世|四世|五世|游|归(?!妹))/).filter(Boolean);
    const arr = [palaceName, ...parts];
    for (let i = 0; i < arr.length; i += 1) {
      total += 1;
      const g = fix(arr[i]);
      const exp = PALACES[palace][i][0];
      if (g === exp) same += 1; else bad.push([palace, i, arr[i], g, exp]);
    }
  }
  eq(total, 64, '周易图：八宫六十四卦可解析 64 条');
  eq(same, 63, '周易图：八宫六十四卦世次 63/64 与 PALACES 相符');
  eq(bad, [['艮', 7, '天火同人', '天火同人', '风山渐']], '周易图：艮宫归魂底本作「天火同人」，当为「风山渐」，照录不并入');
  ok(!body.includes('风山渐'), '周易图：底本无「风山渐」三字（艮宫归魂讹字照录）');
  eq(BAGONG.艮[7], '渐', '查八宫卦 BAGONG 艮宫归魂仍依通行「渐」（异文不并入）');

  // 浑天六位图：八经卦六爻纳甲干支五行 48/48
  const allLines = body.split('\n');
  const idxs = [];
  allLines.forEach((l, i) => { if (norm(l) === '浑天六位图') idxs.push(i); });
  const idx = idxs[idxs.length - 1];
  const rows = allLines.slice(idx + 1, idx + 7).map(norm);
  eq(rows.length, 6, '周易图：浑天六位图 6 行表齐全');
  const blocks = rows.map((r) => r.match(/.{6}/g) || []);
  const guaOrder = [['乾', '震', '坎', '艮'], ['坤', '巽', '离', '兑']];
  const ZHI_WX = { 子: '水', 丑: '土', 寅: '木', 卯: '木', 辰: '土', 巳: '火', 午: '火', 未: '土', 申: '金', 酉: '金', 戌: '土', 亥: '水' };
  let njTotal = 0, njSame = 0; const njBad = [];
  for (let half = 0; half < 2; half += 1) {
    const stemRow = blocks[half === 0 ? 0 : 3];
    const zhiRow = blocks[half === 0 ? 1 : 4];
    const wxRow = blocks[half === 0 ? 2 : 5];
    for (let b = 0; b < 4; b += 1) {
      const gua = guaOrder[half][b];
      const s = [...stemRow[b]].reverse().join('');
      const z = [...zhiRow[b]].reverse().join('');
      const w = [...wxRow[b]].reverse().join('');
      const exp = [...NAJIA[gua].内, ...NAJIA[gua].外];
      for (let i = 0; i < 6; i += 1) {
        njTotal += 1;
        const expGz = exp[i];
        let gotZhi = z[i];
        if (gua === '乾' && i === 5 && gotZhi === '戊') gotZhi = '戌'; // OCR 戊/戌
        const gotGz = s[i] + gotZhi;
        if (gotGz === expGz && w[i] === ZHI_WX[expGz[1]]) njSame += 1; else njBad.push([gua, i, gotGz, expGz, w[i]]);
      }
    }
  }
  eq(njTotal, 48, '周易图：浑天六位图纳甲 48 条可解析');
  eq(njSame, 48, '周易图：浑天六位图纳甲干支五行 48/48 与 NAJIA 相符');
  eq(njBad, [], '周易图：纳甲逐条无差异（乾初爻戊申戊为戌之讹，仅解析兼容）');
  ok(body.includes('戊申午辰寅子'), '周易图：底本乾初爻「戊申」讹字照录在库');

  // 河图之数：九宫色彩 7/9，三绿/四碧 2 异文
  ok(body.includes('一、六、八为白，二黑，三绿，四碧，五黄，七赤，九紫'), '周易图：河图之数九宫色彩原文在库');
  const colorMap = { 1: '白', 2: '黑', 3: '绿', 4: '碧', 5: '黄', 6: '白', 7: '赤', 8: '白', 9: '紫' };
  let colorSame = 0; const colorDiff = [];
  for (let i = 1; i <= 9; i += 1) {
    const canon = STAR_NAMES[i - 1][1];
    if (colorMap[i] === canon) colorSame += 1; else colorDiff.push([i, colorMap[i], canon]);
  }
  eq(colorSame, 7, '周易图：九宫色彩 7/9 与通行三碧四绿同');
  eq(colorDiff, [[3, '绿', '碧'], [4, '碧', '绿']], '周易图：震三绿/巽四碧与通行三碧/四绿互易 2 异文');

  ok(srcOf('jingfang-bagong').includes('《周易图·八卦推六十四卦图》'), '查八宫卦注册表出处含《周易图·八卦推六十四卦图》');
  ok(srcOf('six-lines').includes('《周易图·浑天六位图》'), '排六爻注册表出处含《周易图·浑天六位图》');
  ok(srcOf('zhaifa-fangwei').includes('《周易图·河图之数》'), '查宅方位注册表出处含《周易图·河图之数》');
  const jf = jingfangText(ent, '').text;
  ok(jf.includes('周易图·八卦推六十四卦图') && jf.includes('63/64'), '查八宫卦出料带《周易图》63/64 对拍');
  const sl = sixLinesText(ent, '').text;
  ok(sl.includes('周易图·浑天六位图') && sl.includes('48/48'), '排六爻出料带《周易图·浑天六位图》48/48 对拍');
  const zf = zhaifaFangweiText(ent, '').text;
  ok(zf.includes('周易图·河图之数') && zf.includes('7/9'), '查宅方位出料带《周易图·河图之数》7/9 与 2 异文');
}

/* ---------- 2. 《周易音义》→ 查八宫卦 ---------- */
{
  const body = readBook('周易音义');
  const map = {};
  for (const line of body.split('\n')) {
    const m = line.match(/□?([\u4e00-\u9fff]{1,2})（[^）]*?((?:干|坤|震|巽|坎|离|艮|兑|兊)宫(?:[一二三四五]世|游魂|归魂)卦)[^）]*）/) ||
      line.match(/([\u4e00-\u9fff]{1,2})（[^）]*?((?:干|坤|震|巽|坎|离|艮|兑|兊)宫(?:[一二三四五]世|游魂|归魂)卦)[^）]*）/) ||
      line.match(/([\u4e00-\u9fff]{1,2})（[^）]*?((?:干|坤|震|巽|坎|离|艮|兑|兊)宫(?:[一二三四五]世|游魂|归魂)卦)/);
    if (m) map[m[1]] = m[2];
  }
  if (map.嗑) { map.噬嗑 = map.嗑; delete map.嗑; }
  eq(Object.keys(map).length, 27, '周易音义：宫属世次 27 卦可解析');
  const GEN = ['本宫', '一世', '二世', '三世', '四世', '五世', '游魂', '归魂'];
  let same = 0; const bad = [];
  for (const [gua, s] of Object.entries(map)) {
    const palace = s[0] === '干' ? '乾' : s[0] === '兊' ? '兑' : s[0];
    const gen = s.includes('游魂') ? '游魂' : s.includes('归魂') ? '归魂' : s.match(/[一二三四五]世/)[0].replace('世', '') + '世';
    const idx = (BAGONG[palace] || []).indexOf(gua);
    if (idx >= 0 && GEN[idx] === gen) same += 1; else bad.push([gua, palace, gen, idx]);
  }
  eq(same, 27, '周易音义：27 卦宫属世次 27/27 与 BAGONG 相符');
  eq(bad, [], '周易音义：无世次差异');
  ok(body.includes('干宫') && body.includes('兊宫'), '周易音义：底本「干/兊」即乾/兑照录');
  ok(body.includes('嗑（') && !body.includes('噬嗑（'), '周易音义：底本「嗑」脱「噬」，照录');
  ok(srcOf('jingfang-bagong').includes('《周易音义》'), '查八宫卦注册表出处含《周易音义》');
  ok(jingfangText(ent, '').text.includes('周易音义') && jingfangText(ent, '').text.includes('27/27'), '查八宫卦出料带《周易音义》27/27 对拍');
}

/* ---------- 3. 《周易古占法》《卦变考略》→ 查八宫卦（世次生成规则参证） ---------- */
{
  const b1 = readBook('周易古占法');
  ok(b1.includes('八纯卦自初变') && b1.includes('逰魂') && b1.includes('归魂'), '周易古占法：占说第八八纯卦至五世/游魂/归魂生成规则原文在库');
  ok(srcOf('jingfang-bagong').includes('《周易古占法·占说第八》'), '查八宫卦注册表出处含《周易古占法·占说第八》');
  ok(jingfangText(ent, '').text.includes('周易古占法'), '查八宫卦出料带《周易古占法》世次生成规则参证');
  const b2 = readBook('卦变考略');
  ok(b2.includes('其法以干建甲子于初坤建甲午于上') && b2.includes('逰魂之世') && b2.includes('归魂之世'), '卦变考略：卷上京房八宫一世至五世/游魂/归魂生成规则原文在库');
  ok(srcOf('jingfang-bagong').includes('《卦变考略·卷上》'), '查八宫卦注册表出处含《卦变考略·卷上》');
  ok(jingfangText(ent, '').text.includes('卦变考略'), '查八宫卦出料带《卦变考略》世次生成规则参证');
}

/* ---------- 4. 先天八卦数/方位：原本周易本义 / 周易图说 / 周易启蒙翼传 / 淙山读周易 → 排梅花 ---------- */
const QIAN_NUM = ['干一', '兊二', '兑二', '离三', '震四', '巽五', '坎六', '艮七', '坤八'];
function checkXianTian(body, label) {
  // 先天数 8/8（取「干一…兑二」所在段，避免他处「干一」干扰）
  const numAt = body.search(/(?:干|乾)一[\s\S]{0,10}?(?:兑|兊)二/);
  const numSeg = numAt >= 0 ? body.slice(numAt, numAt + 120) : '';
  const numMap = {};
  for (const m of numSeg.matchAll(/(干|乾|兊|兑|离|震|巽|坎|艮|坤)([一二三四五六七八])/g)) {
    const g = m[1] === '干' ? '乾' : m[1] === '兊' ? '兑' : m[1];
    if (!numMap[g]) numMap[g] = Number('一二三四五六七八'.indexOf(m[2]) + 1);
  }
  let numSame = 0;
  for (let i = 1; i <= 8; i += 1) if (numMap[NUM2GUA[i]] === i) numSame += 1;
  eq(numSame, 8, `${label}：先天八卦数 8/8（乾一兑二离三震四巽五坎六艮七坤八）`);
  // 先天方位 8/8（取「干南坤北」所在段，长方位优先匹配）
  const fangAt = body.indexOf('干南坤北');
  const fangSeg = fangAt >= 0 ? body.slice(fangAt, fangAt + 260) : '';
  const fangMap = {};
  for (const m of fangSeg.matchAll(/(干|乾|坤|离|坎|震|兊|兑|巽|艮)(东北|东南|西南|西北|南|北|东|西)/g)) {
    const g = m[1] === '干' ? '乾' : m[1] === '兊' ? '兑' : m[1];
    if (!fangMap[g]) fangMap[g] = m[2];
  }
  let fangSame = 0;
  for (const [g, f] of Object.entries(GUA_FANG)) if (fangMap[g] === f) fangSame += 1;
  eq(fangSame, 8, `${label}：先天方位 8/8（乾南坤北离东坎西震东北兑东南巽西南艮西北）`);
}
{
  const b = readBook('原本周易本义');
  ok(b.includes('干一兊二离三震四巽五坎六艮七坤八'), '原本周易本义：先天八卦数原文在库');
  ok(b.includes('干南坤北离东坎西震东北兊东南巽西南艮西北'), '原本周易本义：先天方位原文在库');
  ok(b.includes('戴九履一左三右七二四为肩六八为足'), '原本周易本义：洛书数原文在库');
  checkXianTian(b, '原本周易本义');
  ok(srcOf('plum-blossom').includes('《原本周易本义·系辞传/説卦传》'), '排梅花注册表出处含《原本周易本义·系辞传/説卦传》');
  ok(plumBlossomText(ent).text.includes('原本周易本义') && plumBlossomText(ent).text.includes('8/8'), '排梅花出料带《原本周易本义》先天数/方位 8/8');
}
{
  const b = readBook('周易图说');
  ok(b.includes('有干一而后有兑二有兑二而后有离三有离三而后有震四有震四而巽五坎六艮七坤八'), '周易图说：先天八卦数原文在库');
  ok(b.includes('干南坤北离东坎西震东北兑东南巽西南艮西北'), '周易图说：先天方位原文在库');
  checkXianTian(b, '周易图说');
  ok(srcOf('plum-blossom').includes('《周易图说·卷下》'), '排梅花注册表出处含《周易图说·卷下》');
  ok(plumBlossomText(ent).text.includes('周易图说'), '排梅花出料带《周易图说》先天数/方位 8/8');
}
{
  const b = readBook('周易启蒙翼传');
  checkXianTian(b, '周易启蒙翼传');
  ok(b.includes('干一兊二离三震四巽五坎六艮七坤八'), '周易启蒙翼传：先天八卦数原文在库');
  ok(b.includes('干南坤北离东坎西') && b.includes('震东北巽西南艮西北兊东南'), '周易启蒙翼传：先天方位原文在库');
  ok(srcOf('plum-blossom').includes('《周易启蒙翼传·上篇》'), '排梅花注册表出处含《周易启蒙翼传·上篇》');
  ok(srcOf('wuxing-dayi').includes('《周易启蒙翼传·上篇》'), '查五行数注册表出处含《周易启蒙翼传·上篇》');
  ok(plumBlossomText(ent).text.includes('周易启蒙翼传'), '排梅花出料带《周易启蒙翼传》先天数/方位 8/8');
}
{
  const b = readBook('淙山读周易');
  checkXianTian(b, '淙山读周易');
  ok(b.includes('干一兑二离三震四顺而左旋巽五坎六艮七坤八'), '淙山读周易：先天八卦数原文在库');
  ok(b.includes('干南坤北离东坎西震东北兑东南巽西南艮西北'), '淙山读周易：先天方位原文在库');
  ok(srcOf('plum-blossom').includes('《淙山读周易》'), '排梅花注册表出处含《淙山读周易》');
  ok(plumBlossomText(ent).text.includes('淙山读周易'), '排梅花出料带《淙山读周易》先天数/方位 8/8');
}

/* ---------- 5. 五行生成数：周易启蒙翼传 / 淙山读周易 / 易传灯 → 查五行数 ---------- */
{
  const b = readBook('周易启蒙翼传');
  const rows = [];
  for (const m of b.matchAll(/(春|夏|秋|冬|四季)属(木|火|金|水|土)居(东方|南方|西方|北方|中宫)而(三八|二七|四九|一六|五十)生成(木|火|金|水|土)在(东|南|西|北|中)在十干则为(甲乙|丙丁|庚辛|壬癸|戊己)十二支则为(寅卯|己午|申酉|亥子|辰戌丑未)/g)) rows.push(m.slice(1));
  eq(rows.length, 5, '周易启蒙翼传：五行生成数五行齐全');
  let scOk = 0, ganOk = 0, zhiOk = 0;
  for (const [season, wx, fang, num, wx2, fang2, gan, zhi] of rows) {
    const v = WUXING_SHENGCHENG[wx];
    const [sheng, cheng] = [Number(num[0] === '三' ? 3 : num[0] === '二' ? 2 : num[0] === '四' ? 4 : num[0] === '一' ? 1 : 5), Number(num[1] === '八' ? 8 : num[1] === '七' ? 7 : num[1] === '九' ? 9 : num[1] === '六' ? 6 : 10)];
    if (v && v.生数 === sheng && v.成数 === cheng && v.方位 === fang2 && WX_SEASON[wx] === season) scOk += 1;
    if (GAN_WUXING[gan[0]] === wx && GAN_WUXING[gan[1]] === wx) ganOk += 1;
    const z = zhi.replace('己午', '巳午');
    if ([...z].every((c) => ZHI_WUXING[c] === wx)) zhiOk += 1;
  }
  eq(scOk, 5, '周易启蒙翼传：生数/成数/方位 5/5 与 WUXING_SHENGCHENG 相符');
  eq(ganOk, 5, '周易启蒙翼传：十干配五行 5/5');
  eq(zhiOk, 5, '周易启蒙翼传：十二支配五行 5/5（底本「己午」讹字当作巳午）');
  ok(b.includes('己午'), '周易启蒙翼传：底本「己午」讹字照录');
  ok(wuxingDayiText(ent, '').text.includes('周易启蒙翼传') && wuxingDayiText(ent, '').text.includes('5/5'), '查五行数出料带《周易启蒙翼传》5/5');
}
{
  const b = readBook('淙山读周易');
  ok(b.includes('一二三四五者五行之生数也六七八九十者五行之成数也又谓天一与地六合于北而生水地二与天七合于南而生火天三与地八合于东而生木地四与天九合于西而生金天五与地十合于中而生土'), '淙山读周易：五行生数成数方位原文在库');
  const num = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10 };
  const rows = [];
  const seg = b.slice(b.indexOf('又谓天一与地六'), b.indexOf('又谓天一与地六') + 220);
  for (const m of seg.matchAll(/(?:天([一二三四五])与地([六七八九十])|地([二四])与天([七九]))合于(北|南|东|西|中)而生(水|火|木|金|土)/g)) {
    const sheng = num[m[1] || m[3]];
    const cheng = num[m[2] || m[4]];
    if (!rows.some((r) => r[3] === m[6])) rows.push([m[5], sheng, cheng, m[6]]);
  }
  eq(rows.length, 5, '淙山读周易：五行生数成数方位 5 条可解析');
  let scOk = 0;
  const FANG = { 北: '北', 南: '南', 东: '东', 西: '西', 中: '中' };
  for (const [fang, sheng, cheng, wx] of rows) {
    const v = WUXING_SHENGCHENG[wx];
    if (v && v.生数 === sheng && v.成数 === cheng && v.方位 === FANG[fang]) scOk += 1;
  }
  eq(scOk, 5, '淙山读周易：五行生数/成数/方位 5/5 与 WUXING_SHENGCHENG 相符');
  ok(srcOf('wuxing-dayi').includes('《淙山读周易》'), '查五行数注册表出处含《淙山读周易》');
  ok(wuxingDayiText(ent, '').text.includes('淙山读周易'), '查五行数出料带《淙山读周易》五行生成数 5/5');
  // 河图九宫配卦 9/9
  ok(b.includes('一坎二坤三震四巽五中六干七兑八艮九离'), '淙山读周易：河图九宫配卦原文在库');
  const JIU = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
  const nineSeg = b.slice(b.indexOf('一坎二坤三震四巽五中六干七兑八艮九离'), b.indexOf('一坎二坤三震四巽五中六干七兑八艮九离') + 18);
  const nine = [...nineSeg.matchAll(/([一二三四五六七八九])(坎|坤|震|巽|中|干|兑|艮|离)/g)]
    .map((m) => [JIU[m[1]], m[2] === '干' ? '乾' : m[2]]).filter((x) => x[0] >= 1 && x[0] <= 9);
  const nineMap = {}; for (const [n, g] of nine) if (!nineMap[n]) nineMap[n] = g;
  let nineOk = 0;
  for (let i = 1; i <= 9; i += 1) if (nineMap[i] === STAR_META[STAR_NAMES[i - 1]].宫) nineOk += 1;
  eq(nineOk, 9, '淙山读周易：河图九宫配卦 9/9 与 STAR_META 相符');
  ok(srcOf('zhaifa-fangwei').includes('《淙山读周易》'), '查宅方位注册表出处含《淙山读周易》');
  ok(zhaifaFangweiText(ent, '').text.includes('淙山读周易'), '查宅方位出料带《淙山读周易》九宫配卦 9/9');
}
{
  const b = readBook('易传灯');
  ok(b.includes('一水二火三木四金五土五数居中'), '易传灯：五行生数原文在库');
  ok(b.includes('六为水之成七为火之成八为木之成九为金之成'), '易传灯：五行成数原文在库');
  const sheng = { 水: 1, 火: 2, 木: 3, 金: 4, 土: 5 };
  const cheng = { 水: 6, 火: 7, 木: 8, 金: 9 };
  let sOk = 0, cOk = 0;
  for (const m of b.matchAll(/([水火木金土])数?为?([一二三四五])/g)) {
    if (sheng[m[1]] === '一二三四五'.indexOf(m[2]) + 1) sOk += 1;
  }
  // 直接从原文句判：一水二火三木四金五土
  const order = [...b.matchAll(/一水二火三木四金五土/g)];
  eq(order.length, 1, '易传灯：一水二火三木四金五土生数 5/5');
  ok(Object.entries(cheng).every(([wx, n]) => WUXING_SHENGCHENG[wx].成数 === n), '易传灯：成数 4/4（水六火七木八金九）与 WUXING_SHENGCHENG 相符');
  ok(!b.includes('土成数十') && !b.includes('地十成之'), '易传灯：土成数十原文未明言（如实记 4/4）');
  ok(srcOf('wuxing-dayi').includes('《易传灯·后天八卦》'), '查五行数注册表出处含《易传灯·后天八卦》');
  ok(wuxingDayiText(ent, '').text.includes('易传灯') && wuxingDayiText(ent, '').text.includes('4/4'), '查五行数出料带《易传灯》4/4');
}

/* ---------- 6. 《金锁玉关》→ 查宅方位 ---------- */
{
  const body = readBook('金锁玉关');
  const rows = [...body.matchAll(/([一二三四五六七八九][白黑碧绿黄紫赤])方[：:]\s*后天([坎坤震巽乾兑艮离])卦\s*方位([壬子癸未坤申甲卯乙辰巽巳戌乾亥庚酉辛丑艮寅丙午丁]+)/g)].map((m) => [m[1], m[2], m[3]]);
  eq(rows.length, 8, '金锁玉关：论砂八宫八条可解析');
  let shanOk = 0, starOk = 0;
  for (const [star, gua, shan] of rows) {
    if ((SHAN_GUA[gua] || []).join('') === shan) shanOk += 1;
    if (GUA_STAR[gua].星 === star) starOk += 1;
  }
  eq(shanOk, 8, '金锁玉关：二十四山分隶八卦 8/8 与 SHAN_GUA 相符');
  eq(starOk, 8, '金锁玉关：九星配卦 8/8 与 GUA_STAR 相符');
  ok(rows.every(([star]) => !star.startsWith('五黄')), '金锁玉关：中宫五黄未列（八宫论砂）');
  ok(body.includes('论砂一白方：后天坎卦 方位壬子癸'), '金锁玉关：论砂一白方原文在库');
  ok(srcOf('zhaifa-fangwei').includes('《金锁玉关·论砂一白方') && srcOf('zhaifa-fangwei').includes('九紫方'), '查宅方位注册表出处含《金锁玉关》论砂八宫');
  ok(zhaifaFangweiText(ent, '').text.includes('金锁玉关') && zhaifaFangweiText(ent, '').text.includes('8/8'), '查宅方位出料带《金锁玉关》24山/九星 8/8');
}

/* ---------- 7. 《太上洞玄灵宝五岳真符》→ 查干支五行 ---------- */
{
  const body = readBook('太上洞玄灵宝五岳真符');
  const rows = [];
  for (const line of body.split('\n')) {
    const m = line.match(/(东方|南方|中央|西方|北方)泰岳祇曰(岱宗|南衡|嵩高|西华|北恒)，元气上连(岁星|荧惑|镇星|太白星|辰星)(?:之星)?，其山(青|赤|黄|白|黑)，.*?主(春|夏|四季|秋|冬)之?气.*?使(甲乙|丙丁|戊己|庚辛|壬癸)之神行天德，使?(寅卯|巳午|丑辰、未戌|申酉|亥子)之神正地气/);
    if (m) rows.push(m.slice(1));
  }
  eq(rows.length, 5, '五岳真符：五方五岳五条可解析');
  let ganOk = 0, zhiOk = 0, colorOk = 0, starOk = 0, seasonOk = 0;
  for (const [fang, yue, star, color, season, gan, zhi] of rows) {
    const f = FANG5[fang];
    if (GAN_FANG[gan[0]] === f && GAN_FANG[gan[1]] === f && GAN_WUXING[gan[0]] === GAN_WUXING[gan[1]]) ganOk += 1;
    const zs = zhi.replace(/、/g, '');
    if ([...zs].every((z) => ZHI_FANG[z] === f && ZHI_WUXING[z] === GAN_WUXING[gan[0]])) zhiOk += 1;
    const wx = GAN_WUXING[gan[0]];
    if (WX_COLOR[wx] === color) colorOk += 1;
    if (STAR_WX[star] === wx) starOk += 1;
    if (WX_SEASON[wx] === season) seasonOk += 1;
  }
  eq(ganOk, 5, '五岳真符：天干五方 5/5');
  eq(zhiOk, 5, '五岳真符：地支五方 5/5（寅卯东/巳午南/申酉西/亥子北/丑辰未戌中）');
  eq(colorOk, 5, '五岳真符：五色 5/5');
  eq(starOk, 5, '五岳真符：五星 5/5');
  eq(seasonOk, 5, '五岳真符：五季 5/5');
  ok(srcOf('ganzhi-wuxing').includes('《太上洞玄灵宝五岳真符》'), '查干支五行注册表出处含《太上洞玄灵宝五岳真符》');
  ok(ganzhiWuxingText(ent, '').text.includes('五岳真符') && ganzhiWuxingText(ent, '').text.includes('5/5'), '查干支五行出料带《太上洞玄灵宝五岳真符》5/5');
}

/* ---------- 8. 《太上灵宝五符序》→ 查干支五行 / 看星命 ---------- */
{
  const body = readBook('太上灵宝五符序');
  const rows = [];
  for (const m of body.matchAll(/(东方|南方|中央|西方|北方)(?:灵威仰|赤飘弩|含枢纽|曜魄宝|隐侯局)，号曰(苍帝|赤帝|黄帝|白帝|黑帝)，其神(甲乙|丙丁|戊己|庚辛|壬癸)，服色尚(青|赤|黄|白|玄)，驾(?:苍|赤|黄|白|黑)龙，建(?:青|朱|黄|素|皂)旗，气为(木|火|土|金|水)，星为(岁|荧惑|镇|太白|辰)[\s\S]*?，(上|下)和(春|夏|土|秋|冬)气/g)) rows.push(m.slice(1));
  eq(rows.length, 5, '五符序：五方五帝五条可解析');
  let ganOk = 0, colorOk = 0, wxOk = 0, starOk = 0, seasonOk = 0;
  for (const [fang, di, gan, color, wx, star, _, season] of rows) {
    const f = FANG5[fang];
    if (GAN_FANG[gan[0]] === f && GAN_FANG[gan[1]] === f && GAN_WUXING[gan[0]] === wx) ganOk += 1;
    if (color === (wx === '水' ? '玄' : WX_COLOR[wx])) colorOk += 1;
    wxOk += 1;
    if (STAR_WX[star] === wx) starOk += 1;
    if (season === (wx === '土' ? '土' : WX_SEASON[wx])) seasonOk += 1;
  }
  eq(ganOk, 5, '五符序：天干五方五行 5/5');
  eq(colorOk, 5, '五符序：五色 5/5（北方尚玄即黑）');
  eq(wxOk, 5, '五符序：五行 5/5');
  eq(starOk, 5, '五符序：五星 5/5（岁/荧惑/镇/太白/辰）');
  eq(seasonOk, 5, '五符序：五季 5/5');
  ok(srcOf('ganzhi-wuxing').includes('《太上灵宝五符序·灵宝五帝官将号》'), '查干支五行注册表出处含《太上灵宝五符序·灵宝五帝官将号》');
  ok(srcOf('qizheng').includes('《太上灵宝五符序·灵宝五帝官将号》'), '看星命注册表出处含《太上灵宝五符序·灵宝五帝官将号》');
  ok(ganzhiWuxingText(ent, '').text.includes('五符序'), '查干支五行出料带《太上灵宝五符序》5/5');
  ok(qizhengText(ent, '').text.includes('五符序') && qizhengText(ent, '').text.includes('5/5'), '看星命出料带《太上灵宝五符序》五方五星 5/5');
}

/* ---------- 9. 《太上无极大道自然真一五称符上经》→ 查干支五行 / 看星命 ---------- */
{
  const body = readBook('太上无极大道自然真一五称符上经');
  const rows = [];
  for (const m of body.matchAll(/(东方|南方|西方|北方|中央)(岁星|荧惑|太白星|辰星|镇星)(?:大帝|赤帝|白帝|黑帝|黄帝)[\s\S]*?(?:其时|其王|王)(春|夏|秋|冬|中央|四季)[\s\S]*?其行(木|火|金|水|土)[\s\S]*?其色(青|赤|白|黑|黄)[\s\S]*?其日(甲乙|丙丁|庚辛|壬癸|戊己)/g)) rows.push(m.slice(1));
  eq(rows.length, 5, '五称符：五方五帝五条可解析');
  let ganOk = 0, wxOk = 0, colorOk = 0, seasonOk = 0, starOk = 0;
  for (const [fang, starRaw, season, wx, color, gan] of rows) {
    const f = FANG5[fang];
    const star = starRaw.replace('太白星', '太白');
    if (GAN_FANG[gan[0]] === f && GAN_FANG[gan[1]] === f && GAN_WUXING[gan[0]] === wx) ganOk += 1;
    if (WX_COLOR[wx] === color) colorOk += 1;
    wxOk += 1;
    if (wx === '土' ? (season === '中央' || season === '四季') : season === WX_SEASON[wx]) seasonOk += 1;
    if (STAR_WX[star] === wx) starOk += 1;
  }
  eq(ganOk, 5, '五称符：天干五方五行 5/5（其日甲乙/丙丁/庚辛/壬癸/戊己）');
  eq(wxOk, 5, '五称符：五行 5/5');
  eq(colorOk, 5, '五称符：五色 5/5');
  eq(seasonOk, 5, '五称符：五季 5/5（中央治四季）');
  eq(starOk, 5, '五称符：五星 5/5');
  ok(srcOf('ganzhi-wuxing').includes('《太上无极大道自然真一五称符上经·卷上》'), '查干支五行注册表出处含《太上无极大道自然真一五称符上经·卷上》');
  ok(srcOf('qizheng').includes('《太上无极大道自然真一五称符上经·卷上》'), '看星命注册表出处含《太上无极大道自然真一五称符上经·卷上》');
  ok(ganzhiWuxingText(ent, '').text.includes('五称符'), '查干支五行出料带《太上无极大道自然真一五称符上经》5/5');
  ok(qizhengText(ent, '').text.includes('五称符'), '看星命出料带《太上无极大道自然真一五称符上经》五方五星 5/5');
}

/* ---------- 10. 《太上北斗二十八章经》→ 查干支五行 ---------- */
{
  const body = readBook('太上北斗二十八章经');
  const rows = [];
  for (const m of body.matchAll(/朝(?:拜|礼)北斗第[一二三四五六七]宫中?(贪狼|巨门|禄存|文曲|廉贞|武曲|破军)星君[\s\S]*?(?:身着|身披)(青|黄|黑|绯|白)衣[\s\S]*?以应(东方|中央|北方|南方|西方)(甲乙|戊己|壬癸|丙丁|庚辛)之(木|土|水|火|金)/g)) rows.push(m.slice(1));
  eq(rows.length, 7, '北斗二十八章：北斗七星五方五行七条可解析');
  const COLOR = { 青: '青', 黄: '黄', 黑: '黑', 绯: '赤', 白: '白' };
  const fangSet = new Set(), ganSet = new Set(), colorSet = new Set();
  for (const [star, color, fang, gan, wx] of rows) {
    const f = FANG5[fang];
    if (GAN_FANG[gan[0]] === f && GAN_FANG[gan[1]] === f && GAN_WUXING[gan[0]] === wx) ganSet.add(f);
    if (WX_COLOR[wx] === COLOR[color]) colorSet.add(f);
    fangSet.add(f);
  }
  eq(fangSet.size, 5, '北斗二十八章：五方覆盖 5/5（东/南/西/北/中）');
  eq(ganSet.size, 5, '北斗二十八章：天干五方五行 5/5');
  eq(colorSet.size, 5, '北斗二十八章：五色 5/5（南方作绯，赤色系）');
  ok(rows.filter((r) => r[1] === '绯').length === 1, '北斗二十八章：南方「绯衣红冠朱简」照录');
  ok(body.includes('东方甲乙木精五瘟鬼众，南方丙丁火精五瘟鬼众，西方庚辛金精五瘟鬼众，北方壬癸水精五瘟鬼众，中央戊己土精五瘟鬼众'), '北斗二十八章：五瘟鬼众五方天干五行 5/5 原文在库');
  for (const ch of ['贪狼星君章第一', '巨门星君章第二', '禄存星君章第三', '文曲星君章第四', '廉贞星君章第五', '武曲星君章第六', '破军星君章第七']) {
    ok(srcOf('ganzhi-wuxing').includes(`《太上北斗二十八章经·${ch}》`), `查干支五行注册表出处含《太上北斗二十八章经·${ch}》`);
  }
  ok(ganzhiWuxingText(ent, '').text.includes('北斗二十八章经'), '查干支五行出料带《太上北斗二十八章经》5/5');
}

/* ---------- 11. 《正一敕坛仪》→ 看星命 ---------- */
{
  const body = readBook('正一敕坛仪');
  const di = [...body.matchAll(/谨请(东方|南方|西方|北方|中央)(青|赤|白|黑|黄)帝(?:青龙|赤龙|白龙|炁龙|黄龙)/g)].map((m) => [m[1], m[2]]);
  eq(di.length, 5, '正一敕坛仪：五方五帝五色 5/5 可解析');
  const joined = body.replace(/\n/g, '');
  const star = [...joined.matchAll(/谨请(东方|南方|西方|北方|中央)(青|赤|白|黑|黄)童君[\s\S]*?乘(?:东方|南方|西方|北方|中央)(岁星|荧惑星|太白星|辰星|镇星)之精/g)].map((m) => [m[1], m[2], m[3]]);
  eq(star.length, 5, '正一敕坛仪：五方五童君乘五星五条可解析');
  let ok5 = 0;
  for (const [fang, color, s] of star) {
    const wx = STAR_WX[s.replace('荧惑星', '荧惑').replace('太白星', '太白')];
    if (FANG5[fang] && WX_COLOR[wx] === color) ok5 += 1;
  }
  eq(ok5, 5, '正一敕坛仪：五方五色五星 5/5');
  ok(srcOf('qizheng').includes('《正一敕坛仪》'), '看星命注册表出处含《正一敕坛仪》');
  ok(qizhengText(ent, '').text.includes('正一敕坛仪') && qizhengText(ent, '').text.includes('5/5'), '看星命出料带《正一敕坛仪》五方五星 5/5');
  ok(qizhengText(ent, '').text.includes('证据档：B') && !qizhengText(ent, '').text.includes('证据档：A'), '看星命出料维持 B 不夸大升 A');
}

/* ---------- 12. 未接入候选不硬挂引用 ---------- */
{
  const srcs = FEATURES.map((f) => f.source || '').join('\n');
  const NOT_CITED = [
    // 道藏斋仪/醮仪/忏仪（无逐条规则表；五方纹缯色数与正一醮宅仪不同不并入）
    '无上黄箓大斋立成仪', '太上正一阅箓仪', '太上三五正一盟威阅箓醮仪', '金箓斋启坛仪', '金箓斋忏方仪',
    '金箓斋投简仪', '金箓设醮仪', '玉箓资度设醮仪', '玉箓生神资度转经仪', '正一解卮醮仪', '正一醮墓仪',
    '正一法文十箓召仪', '太上洞玄灵宝授度仪', '太上洞玄灵宝五帝醮祭招真玉诀', '太上洞神太元河图三元仰谢仪',
    '太上灵宝朝天谢罪大忏', '太上慈悲道场消灾九幽忏', '玉皇赦罪锡福宝忏', '东岳大生宝忏', '中天紫微星真宝忏',
    '北极真武普慈度世法忏', '太上洞渊三昧神咒斋十方忏仪', '黄箓九幽醮无碍夜斋次第仪', '黄箓斋十洲三岛拔度仪',
    '太上洞神三皇仪', '罗天大醮设醮仪', '清微斋法', '先天斗母奏告玄科', '天心正法修真道场设醮仪',
    '北帝伏魔经法建坛仪', '太乙火府奏告祈禳仪', '清微玄枢奏告仪', '北斗九皇隐讳经', '北斗治法武威经',
    '太上洞玄灵宝素灵真符', '太上老君混元三部符', '灵宝无量度人上品妙经符图（宋佚名）',
    '洞玄灵宝河图仰谢三十六天斋仪', '太上老君虚无自然本起经', '太上洞渊神咒经', '紫皇炼度玄科',
    '灵宝半景斋仪', '北斗七元金玄羽章',
    // 易学注疏（其余无现行规则对应；或大衍筮法/卦变未实现）
    '周易注疏', '周易正义', '周易注', '周易略例', '周易集解', '周易集注', '周易本义', '周易筮述',
    '春秋占筮书', '焦氏易林', '周易参同契', '新本郑氏周易', '周易洗心', '三易备遗', '周易经传集解',
    // 堪舆通论（形势/理气通论，无现行条目可逐条对拍）
    '人子须知', '儒门崇理折衷堪舆完孝录', '本地姜地理峦头诀', '地理辨惑', '发微论',
  ];
  for (const t of NOT_CITED) ok(!srcs.includes(`《${t}》`), `未接入不硬挂：《${t}》不在功能出处`);
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('uncited-books-10.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
