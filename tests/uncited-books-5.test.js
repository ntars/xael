/**
 * tests/uncited-books-5.test.js —— 第二十四辑：零引用底本接入（四）后的逐字对拍
 *
 * 覆盖 5 部原被引为 0 的已入藏底本：
 *   《紫微斗数全书》《九天上圣秘传金符经》《命理探源》《千里命稿》《周易干凿度》
 * 对拍：紫微居宫断语 168 格；金符经九星三表 180 日；五虎遁 5/5、五鼠遁 5/5、
 *   立春换年、大运顺逆、纳音 30/30、五合 5/5；十干长生/临官 10/10；太一游九宫八宫序 8/8。
 * 底本 OCR/异体字只在解析时兼容并注明，不改底本正文。
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { FEATURES } from '../src/core/features/registry.js';
import { PALACE_READINGS } from '../src/core/purple-star/data/palace-readings.js';
import { purpleStarText } from '../src/core/features/render/purple-star.js';
import { fourPillarsChart } from '../src/core/four-pillars/chart.js';
import { luckCyclesOf } from '../src/core/four-pillars/luck-cycles.js';
import { fourPillarsText, luckCyclesText } from '../src/core/features/render/four-pillars.js';
import { wuHuDun, wuShuDun } from '../src/core/common/constants.js';
import { NAYIN_60 } from '../src/core/nayin/index.js';
import { SANDE } from '../src/core/sande/index.js';
import { GAN_CHANGSHENG } from '../src/core/liuren-changsheng/index.js';
import { JINFU_STARS, JINFU_JI, jinFuJingOf } from '../src/core/yuxiaji/index.js';
import { TAIYI_PALACES } from '../src/core/taiyi-jing/index.js';
import { jinFuJingText, liurenChangshengText, nayinText, sandeText, taiyiJingText } from '../src/core/features/render/extra.js';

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
const ent = { date: { year: 2024, month: 2, day: 10 }, time: { hour: 12 }, gender: 'male' };
const GANS = '甲乙丙丁戊己庚辛壬癸';
const ZHIS = '子丑寅卯辰巳午未申酉戌亥';

/* ---------- 1. 《紫微斗数全书》→ 排紫微（星曜居宫断语 168 格数据源） ---------- */
{
  const { body } = readBook('紫微斗数全书');
  ok(body.includes('紫微居命宫') && body.includes('紫微属土，南北斗，化帝座，为官禄主'), '紫微斗数全书：紫微居命宫原文在库');
  const secs = [...body.matchAll(/### ([^\n]+)\n+([\s\S]*?)(?=\n### |\n## |\n（完）|$)/g)];
  eq(secs.length, 168, '紫微斗数全书：星居宫断语 168 格齐全');
  const norm = (s) => String(s).replace(/\s+/g, '').replace(/（[^）]*）/g, '').replace(/\([^)]*\)/g, '');
  let exact = 0, miss = 0;
  for (const m of secs) {
    const mm = m[1].trim().match(/^(.+?)居(.+)$/);
    if (!mm) { miss += 1; continue; }
    const data = PALACE_READINGS[mm[2]] && PALACE_READINGS[mm[2]][mm[1]];
    if (data && norm(m[2]) === norm(data)) exact += 1; else miss += 1;
  }
  eq(exact, 168, '紫微斗数全书：168 格与 PALACE_READINGS 逐格一致 168/168');
  eq(miss, 0, '紫微斗数全书：无缺格/异文');
  const out = purpleStarText({ date: { year: 1990, month: 6, day: 15 }, time: { hour: 0 }, gender: 'male' }).text;
  ok(out.includes('《紫微斗数全书》') && out.includes('168 格'), '排紫微出料带《紫微斗数全书》168 格说明');
  const f = FEATURES.find((x) => x.key === 'purple-star');
  ok(f && f.source.includes('《紫微斗数全书·紫微居命宫》'), '排紫微注册表出处含《紫微斗数全书·紫微居命宫》');
}

/* ---------- 2. 《九天上圣秘传金符经》→ 查金符星（180 日逐日对拍） ---------- */
{
  const { body } = readBook('九天上圣秘传金符经');
  ok(body.includes('天有九星，愿济世间') && body.includes('四孟之月') && body.includes('四仲之月') && body.includes('四季之月'), '九天上圣秘传金符经：九星与四孟/四仲/四季三表在库');
  const seg = body.slice(body.indexOf('正四七十四孟之月'), body.indexOf('诸葛先生万年出行图'));
  const cats = []; let cur = null;
  for (const line of seg.split('\n')) {
    if (/孟之月/.test(line)) { cur = { cat: 0, rows: [] }; cats.push(cur); continue; }
    if (/仲之月/.test(line)) { cur = { cat: 1, rows: [] }; cats.push(cur); continue; }
    if (/季之月/.test(line)) { cur = { cat: 2, rows: [] }; cats.push(cur); continue; }
    if (!cur) continue;
    for (const m of line.matchAll(/([甲乙丙丁戊己庚辛壬癸])([子丑寅卯辰巳午未申酉戌亥已己])\s*([^\s、，。]+)/g)) {
      const zhi = (m[2] === '已' || m[2] === '己') ? '巳' : m[2]; // 底本 OCR：丁已当作丁巳（仅解析兼容）
      cur.rows.push([m[1] + zhi, m[3]]);
    }
  }
  eq(cats.length, 3, '九天上圣秘传金符经：四孟/四仲/四季三段齐全');
  eq(cats.map((c) => c.rows.length).join(','), '60,60,60', '九天上圣秘传金符经：三表各 60 日 = 180 条');
  const mapStar = (s) => {
    if (s === '或星') return '惑星';
    if (s === '卜水' || s === '卜星' || s === '卜木') return '蔔木';
    if (s === '角巳' || s === '角已' || s === '角己') return '角己';
    if (s === '禾力') return '禾刀';
    return s;
  };
  const GZ = Array.from({ length: 60 }, (_, i) => GANS[i % 10] + ZHIS[i % 12]);
  const months = [1, 2, 3]; // 各取四孟/四仲/四季之一月验 cat
  let cnt = 0, diff = 0;
  for (const c of cats) {
    for (const [gz, rawStar] of c.rows) {
      const d = GZ.indexOf(gz);
      if (d < 0) { diff += 1; continue; }
      const exp = jinFuJingOf(months[c.cat], d).star;
      cnt += 1;
      if (mapStar(rawStar) !== exp) diff += 1;
    }
  }
  eq(cnt, 180, '九天上圣秘传金符经：可定位干支 180 条');
  eq(diff, 0, '九天上圣秘传金符经：三表逐日九星 180/180 与 jinFuJingOf 相符（OCR 讹字仅解析兼容）');
  ok(['或星', '卜水', '角巳', '禾力', '丁已'].every((x) => body.includes(x)), '九天上圣秘传金符经：底本讹字原文照录在库');
  eq(JINFU_JI, ['煞贡', '直星', '人专'], '金符经：煞贡/直星/人专三星为吉（本法 JINFU_JI）');
  ok(body.includes('青龙天德符入宅') && body.includes('金柜符入宅') && body.includes('六阴金堂符入宅'), '九天上圣秘传金符经：三星吉名原文在库');
  ok(body.includes('名曰朱雀入宅') && body.includes('名曰白虎入宅') && body.includes('名曰黑道符入宅'), '九天上圣秘传金符经：凶星断语原文在库');
  const out = jinFuJingText(ent, '金符经').text;
  ok(out.includes('九天上圣秘传金符经') && out.includes('180/180'), '查金符星出料带《九天上圣秘传金符经》180/180 对拍说明');
  const f = FEATURES.find((x) => x.key === 'jinfujing');
  ok(f && f.source.includes('《九天上圣秘传金符经·四孟之月/四仲之月/四季之月》'), '查金符星注册表出处含《九天上圣秘传金符经》三表');
}

/* ---------- 3. 《命理探源》→ 排八字 / 排运程 / 查纳音 / 查三德相合 ---------- */
{
  const { body } = readBook('命理探源');
  for (const h of ['推年法', '推月法', '推时法', '推大运法', '六十花甲子纳音五行', '五合五行']) {
    ok(body.includes(h), `命理探源：${h}在库`);
  }
  // 推年法：立春前上一年、立春后本年（与四柱年柱对拍）
  ok(body.includes('在本年正月立春前生者，皆以上一年干支为主') && body.includes('在本年十二月立春后生者，皆以下一年干支为主'), '命理探源：立春换年三条原文在库');
  eq(fourPillarsChart({ y: 2024, m: 2, d: 3, h: 12, gender: '男' }).pillars.年.干支, '癸卯', '命理探源：2024-02-03 立春前年柱为癸卯（依推年法）');
  eq(fourPillarsChart({ y: 2024, m: 2, d: 10, h: 12, gender: '男' }).pillars.年.干支, '甲辰', '命理探源：2024-02-10 立春后年柱为甲辰');
  eq(fourPillarsChart({ y: 2025, m: 2, d: 5, h: 12, gender: '男' }).pillars.年.干支, '乙巳', '命理探源：2025-02-05 立春后年柱为乙巳');
  // 推月法：五虎遁 5/5
  const yueSeg = body.slice(body.indexOf('推月法'), body.indexOf('推日法'));
  const hu = [...yueSeg.matchAll(/([甲乙丙丁戊己庚辛壬癸])([甲乙丙丁戊己庚辛壬癸])之?年?正月起([甲乙丙丁戊己庚辛壬癸])/g)];
  eq(hu.length, 5, '命理探源：推月法五虎遁五行齐全');
  let huDiff = 0;
  for (const m of hu) {
    const i = GANS.indexOf(m[1]), j = GANS.indexOf(m[2]);
    if (i % 5 !== j % 5 || GANS[wuHuDun(i, 0)] !== m[3]) huDiff += 1;
  }
  eq(huDiff, 0, '命理探源：五虎遁 5/5 与 wuHuDun（甲己丙/乙庚戊/丙辛庚/丁壬壬/戊癸甲）相符');
  // 推时法：五鼠遁 5/5
  const shiSeg = body.slice(body.indexOf('推时法'), body.indexOf('推大运法'));
  const shu = [...shiSeg.matchAll(/([甲乙丙丁戊己庚辛壬癸])([甲乙丙丁戊己庚辛壬癸])日起([甲乙丙丁戊己庚辛壬癸])子时/g)];
  eq(shu.length, 5, '命理探源：推时法五鼠遁五行齐全');
  let shuDiff = 0;
  for (const m of shu) {
    const i = GANS.indexOf(m[1]), j = GANS.indexOf(m[2]);
    if (i % 5 !== j % 5 || GANS[wuShuDun(i, 0)] !== m[3]) shuDiff += 1;
  }
  eq(shuDiff, 0, '命理探源：五鼠遁 5/5 与 wuShuDun（甲己甲/乙庚丙/丙辛戊/丁壬庚/戊癸壬）相符');
  // 推大运法：阳男阴女顺、阴男阳女逆 + 三日一岁
  ok(body.includes('阳男阴女顺行，数之未来节，阴男阳女逆行，数之过去节，皆遇节而止。三日为一岁'), '命理探源：推大运法顺逆与三日一岁原文在库');
  const dirs = [
    [1990, '男', '顺排'], [1990, '女', '逆排'], [1991, '男', '逆排'], [1991, '女', '顺排'],
  ];
  eq(dirs.map(([y, g]) => luckCyclesOf({ y, m: 6, d: 15, h: 10, gender: g }, 1).顺逆).join(','), '顺排,逆排,逆排,顺排', '命理探源：大运顺逆 4 组合与 luckCyclesOf 相符（阳男阴女顺/阴男阳女逆）');
  const yun = luckCyclesOf({ y: 2024, m: 2, d: 10, h: 12, gender: '女' }, 1);
  eq([yun.顺逆, yun.起运.年, yun.起运.月, yun.起运.日], ['逆排', 1, 11, 10], '命理探源：2024-02-10 12时女逆排 → 1年11月10天（三日折一年实测样本）');
  // 六十花甲子纳音五行：30/30
  const nySeg = body.slice(body.indexOf('六十花甲子纳音五行'), body.indexOf('五合五行'));
  const nyRows = nySeg.split('\n').map((x) => x.trim()).filter((x) => /^[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥][甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/.test(x));
  eq(nyRows.length, 30, '命理探源：六十花甲子纳音五行 30 组齐全');
  let nyDiff = 0;
  nyRows.forEach((line, i) => {
    const m = line.match(/^[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥][甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]([^。]+)。?$/);
    const got = m ? m[1].replace(/腊/g, '蜡') : '';
    if (got !== NAYIN_60[i]) nyDiff += 1;
  });
  eq(nyDiff, 0, '命理探源：三十组纳音 30/30 与 NAYIN_60 相符（白腊→白蜡异体兼容）');
  ok(body.includes('庚辰辛巳白腊金') && NAYIN_60[8] === '白蜡金', '命理探源：白腊/白蜡异体并存已注明');
  // 五合五行：5/5 与 SANDE 相符
  const heStart = body.indexOf('五合五行');
  const heSeg = body.slice(heStart, body.indexOf('《考原》', heStart));
  const he = [...heSeg.matchAll(/([甲乙丙丁戊己庚辛壬癸])与([甲乙丙丁戊己庚辛壬癸])合?化?([金木水火土])/g)];
  eq(he.length, 5, '命理探源：五合五行五组齐全');
  let heDiff = 0;
  for (let i = 0; i < he.length; i++) {
    if (`${he[i][1]}${he[i][2]}` !== SANDE[i].join('')) heDiff += 1;
  }
  eq(heDiff, 0, '命理探源：十干五合 5/5 与 SANDE 逐条相符');
  // 注册表与出料
  const f4 = FEATURES.find((x) => x.key === 'four-pillars');
  const fyc = FEATURES.find((x) => x.key === 'luck-cycles');
  const fny = FEATURES.find((x) => x.key === 'nayin');
  const fsd = FEATURES.find((x) => x.key === 'sande');
  ok(f4 && f4.source.includes('《命理探源·推年法/推月法/推时法》'), '排八字注册表出处含《命理探源》三法');
  ok(fyc && fyc.source.includes('《命理探源·推大运法》'), '排运程注册表出处含《命理探源·推大运法》');
  ok(fny && fny.source.includes('《命理探源·六十花甲子纳音五行》'), '查纳音注册表出处含《命理探源·六十花甲子纳音五行》');
  ok(fsd && fsd.source.includes('《命理探源·五合五行》'), '查三德相合注册表出处含《命理探源·五合五行》');
  const o4 = fourPillarsText(ent).text;
  ok(o4.includes('命理探源') && o4.includes('五虎遁') && o4.includes('五鼠遁'), '排八字出料带《命理探源》五虎/五鼠对拍说明');
  ok(luckCyclesText(ent).text.includes('命理探源，') || luckCyclesText(ent).text.includes('命理探源'), '排运程出料带《命理探源》对拍说明');
  ok(nayinText(ent, '纳音 甲子').text.includes('命理探源') && nayinText(ent, '纳音 甲子').text.includes('30/30'), '查纳音出料带《命理探源》30/30 说明');
  ok(sandeText(ent, '三德相合 甲').text.includes('命理探源') && sandeText(ent, '三德相合 甲').text.includes('5/5'), '查三德相合出料带《命理探源》5/5 说明');
}

/* ---------- 4. 《千里命稿》→ 查长生 / 排八字（十干长生临官 10/10） ---------- */
{
  const { body } = readBook('千里命稿');
  ok(body.includes('天干篇') && body.includes('地支篇'), '千里命稿：天干篇/地支篇在库');
  const s = body.indexOf('天干篇', 200), e = body.indexOf('地支篇', 200);
  const seg = body.slice(s, e);
  const lines = seg.split('\n').map((x) => x.trim());
  const data = {};
  for (let k = 0; k < lines.length; k++) {
    const l = lines[k];
    if (/^[甲乙丙丁戊己庚辛壬癸]$/.test(l)) { data[l] ||= {}; continue; }
    const m = l.match(/长[生在]*在?([子丑寅卯辰巳午未申酉戌亥])/);
    const m2 = l.match(/临官(?:在|于)?([子丑寅卯辰巳午未申酉戌亥])/);
    if (m || m2) {
      let g = null;
      for (let j = k - 1; j >= Math.max(0, k - 8); j--) {
        if (/^[甲乙丙丁戊己庚辛壬癸]$/.test(lines[j])) { g = lines[j]; break; }
      }
      if (!g) continue;
      data[g] ||= {};
      if (m && !data[g].长生) data[g].长生 = m[1];
      if (m2 && !data[g].临官) data[g].临官 = m2[1];
    }
  }
  eq(Object.keys(data).length, 10, '千里命稿：天干篇十干齐全');
  let d1 = 0, d2 = 0;
  for (const [g, v] of Object.entries(GAN_CHANGSHENG)) {
    if (data[g]?.长生 !== v.长生) d1 += 1;
    if (data[g]?.临官 !== v.临官) d2 += 1;
  }
  eq(d1, 0, '千里命稿：十干长生 10/10 与 GAN_CHANGSHENG 相符（庚干「长在在巳」讹字兼容）');
  eq(d2, 0, '千里命稿：十干临官 10/10 与 GAN_CHANGSHENG 相符');
  // 天干篇逐干阴阳 10/10，与顺逆行向相符
  let curG = null, yinDiff = 0;
  const yinSeen = {};
  for (const l of lines) {
    if (/^[甲乙丙丁戊己庚辛壬癸]$/.test(l)) { curG = l; continue; }
    const m = l.match(/^性别：属([阴阳])/);
    if (m && curG && !yinSeen[curG]) {
      yinSeen[curG] = m[1];
      if (m[1] !== GAN_CHANGSHENG[curG].阴阳) yinDiff += 1;
    }
  }
  eq(Object.keys(yinSeen).length, 10, '千里命稿：十干阴阳条目 10 条齐全');
  eq(yinDiff, 0, '千里命稿：十干阴阳 10/10 与 GAN_CHANGSHENG 相符');
  const o1 = liurenChangshengText(ent, '六壬长生 甲').text;
  ok(o1.includes('千里命稿') && o1.includes('10/10'), '查长生出料带《千里命稿》10/10 对拍说明');
  const o2 = fourPillarsText(ent).text;
  ok(o2.includes('千里命稿'), '排八字出料带《千里命稿》十干长生参证说明');
  const f1 = FEATURES.find((x) => x.key === 'liuren-changsheng');
  const f2 = FEATURES.find((x) => x.key === 'four-pillars');
  ok(f1 && f1.source.includes('《千里命稿·天干篇》'), '查长生注册表出处含《千里命稿·天干篇》');
  ok(f2 && f2.source.includes('《千里命稿·天干篇》'), '排八字注册表出处含《千里命稿·天干篇》');
}

/* ---------- 5. 《周易干凿度》→ 查太乙宫（太一游九宫八宫次序源流参证） ---------- */
{
  const { body } = readBook('周易干凿度');
  ok(body.includes('太一取其数以行九宫') && body.includes('四正四维皆合于十五'), '周易干凿度：太一游九宫原文在库');
  const at = body.indexOf('太一下九宫从坎宫始');
  const seg = body.slice(at, at + 1200);
  const seq = [['坎宫', 1], ['坤宫', 2], ['震宫', 3], ['巽长女', 4], ['中央之宫', 5], ['干宫', 6], ['兊宫', 7], ['艮宫', 8], ['离宫', 9]];
  const found = seq.map(([t, n]) => [seg.indexOf(t), n]);
  ok(found.every(([p]) => p >= 0), '周易干凿度：太一游九宫九宫名次齐全');
  ok(found.every(([p], i) => i === 0 || p > found[i - 1][0]), '周易干凿度：太一自坎→坤→震→巽→中→乾→兑→艮→离次序');
  eq(found.filter(([, n]) => n !== 5).map(([, n]) => n), TAIYI_PALACES, '周易干凿度：去中五八宫次序 8/8 与 TAIYI_PALACES 相符');
  const out = taiyiJingText(ent, '太乙九宫').text;
  ok(out.includes('周易干凿度') && out.includes('8/8'), '查太乙宫出料带《周易干凿度》八宫次序 8/8 参证');
  const f = FEATURES.find((x) => x.key === 'taiyi-jing');
  ok(f && f.source.includes('《周易干凿度·卷上》'), '查太乙宫注册表出处含《周易干凿度·卷上》');
}

/* ---------- 6. 覆盖变化：五部原零引用底本现均被引用 ---------- */
{
  const srcs = FEATURES.map((f) => f.source || '').join('\n');
  for (const t of ['紫微斗数全书', '九天上圣秘传金符经', '命理探源', '千里命稿', '周易干凿度']) {
    ok(srcs.includes(`《${t}`), `注册表已引用《${t}》`);
  }
  // 分级不夸大：索引类条目维持 B（查金符星/查纳音/查三德相合/查长生），既有 A 维持 A
  const byShort = Object.fromEntries(FEATURES.map((f) => [f.shortName, f]));
  ok(byShort['查金符星'] && byShort['查金符星'].source.includes('索引条目维持 B'), '查金符星：出处注明索引条目维持 B');
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('uncited-books-5.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
