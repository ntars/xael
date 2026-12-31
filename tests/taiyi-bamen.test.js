/**
 * tests/taiyi-bamen.test.js —— 太乙八门门宫校正与底本逐条对拍（第八辑）
 *
 * 疑点：旧实现 GONG_DOOR 作 3震生 / 8艮伤；《黄帝太乙八门逆顺生死诀·阳遁》作
 *   「甲子一休，甲戌三伤，甲申六开，甲午八生」——3宫伤、8宫生，与旧实现相反。
 * 本测试以库内六证对拍校正后算法：
 *   ① 《黄帝太乙八门逆顺生死诀》阳遁/阴遁起宫表与八节配宫
 *   ② 《太乙金镜式经·推八门所主法》八门直八卦位
 *   ③ 《黄帝太乙八门入式秘诀》八门配卦五行
 *   ④ 《钦定协纪辨方书·八门九星定例歌》/「以休门为一白…」
 *   ⑤ 《遁甲符应经》「生门在八宫」
 *   ⑥ 《奇门宝鉴》「艮宫得生门」「正东为伤门」
 * 并校验 qimen-core 同一处门宫表已同步校正。
 */

import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { GONG_DOOR, taiyiBamenChart, taiyiBamenDaily, taiyiYearDoorOfYear, taiyiBamen, TAIYI_DAILY_PALACE } from '../src/core/taiyi-bamen/index.js';
const { START_YANG, START_YIN } = taiyiBamen;
import { qimenCore } from '../src/core/qimen-core/index.js';
import { taiyiBamenText } from '../src/core/features/render/extra.js';
import { FEATURES } from '../src/core/features/registry.js';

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
  return { body, flat: raw.replace(/\s+/g, '') };
};
const GUA_GONG = { 乾: 6, 坎: 1, 艮: 8, 震: 3, 巽: 4, 离: 9, 坤: 2, 兑: 7 };
const NUM = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };

/* ---------- 0. 门宫表本身 ---------- */
{
  eq(Object.fromEntries(Object.entries(GONG_DOOR).filter(([, v]) => v.door).map(([g, v]) => [g, v.door])),
    { 1: '休', 2: '死', 3: '伤', 4: '杜', 6: '开', 7: '惊', 8: '生', 9: '景' },
    '太乙八门门宫表：1休 2死 3伤 4杜 6开 7惊 8生 9景（3/8 已校正）');
  eq([taiyiBamenChart('甲', '戌').door, taiyiBamenChart('甲', '戌').gua], ['伤', '震'], '甲戌阳遁 → 3宫伤门震');
  eq([taiyiBamenChart('甲', '午').door, taiyiBamenChart('甲', '午').gua], ['生', '艮'], '甲午阳遁 → 8宫生门艮');
  eq([taiyiBamenChart('甲', '子').door, taiyiBamenChart('甲', '子').palace], ['休', 1], '甲子阳遁 → 1宫休门');
  eq([taiyiBamenChart('乙', '酉').door, taiyiBamenChart('乙', '酉').palace, taiyiBamenChart('乙', '酉').gua], ['伤', 3, '震'], '乙酉阴遁（甲申旬）→ 3宫伤门震');
  eq(taiyiBamenChart('乙', '酉').pathDoors, ['杜', '伤'], '乙酉阴遁所历宫位门序 4杜→3伤');
  eq([taiyiBamenChart('乙', '酉').xun, taiyiBamenChart('乙', '酉').start], ['甲申', 4], '乙酉属甲申旬，阴遁起 4 宫');
  eq([taiyiBamenChart('丙', '寅').xun, taiyiBamenChart('丙', '寅').palace], ['甲子', 3], '丙寅属甲子旬，阳遁起 1 宫进二步落 3 宫');
}

/* ---------- 1. 《黄帝太乙八门逆顺生死诀》阳遁/阴遁表 + 八节配宫 ---------- */
{
  const { body, flat } = readBook('黄帝太乙八门逆顺生死诀');
  const yangLine = (body.match(/甲子一休[^\n]*/) || [''])[0];
  ok(yangLine.includes('甲戌三伤') && yangLine.includes('甲申六开') && yangLine.includes('甲午八生'), '逆顺生死诀阳遁表载 甲戌三伤/甲申六开/甲午八生');
  ok(yangLine.includes('甲寅三寅'), '逆顺生死诀阳遁表末条底本作「甲寅三寅」（讹字，照录不改）');
  // 阳遁起宫 6/6（含讹字条只比宫数）
  const yangPalace = [...yangLine.matchAll(/甲(子|戌|申|午|辰|寅)([一二三四五六七八九])/g)].map((m) => [m[1], NUM[m[2]]]);
  eq(yangPalace.length, 6, '逆顺生死诀阳遁表六甲旬起宫齐全');
  eq(yangPalace.filter(([z, p]) => START_YANG['甲' + z] !== p).length, 0, '逆顺生死诀阳遁起宫 6/6 与 START_YANG 相符');
  // 阳遁门名 5/5（甲寅三寅为底本讹字，门名按宫位表 3伤）
  const yangDoor = [...yangLine.matchAll(/甲(子|戌|申|午|辰)一?([一二三四五六七八九])([休生伤杜景死惊开])/g)].map((m) => [NUM[m[2]], m[3]]);
  ok(yangDoor.length >= 5, '逆顺生死诀阳遁表可读门名条目 ≥5');
  eq(yangDoor.filter(([p, d]) => GONG_DOOR[p].door !== d).length, 0, '逆顺生死诀阳遁门名逐条与 GONG_DOOR 相符（含甲戌三伤/甲午八生）');
  // 阴遁 6/6
  const yinLine = (body.match(/甲子九景[^\n]*/) || [''])[0];
  const yinPairs = [...yinLine.matchAll(/甲(子|戌|申|午|辰|寅)([一二三四五六七八九])([休生伤杜景死惊开])/g)].map((m) => [m[1], NUM[m[2]], m[3]]);
  eq(yinPairs.length, 6, '逆顺生死诀阴遁表六甲旬齐全');
  eq(yinPairs.filter(([z, p, d]) => START_YIN['甲' + z] !== p || GONG_DOOR[p].door !== d).length, 0, '逆顺生死诀阴遁起宫与门名 6/6 与 START_YIN/GONG_DOOR 相符');
  // 八节配宫 8/8 + 八节门旺与 GONG_DOOR 相符
  const jieLine = (body.match(/一宫冬至[^\n]*/) || [''])[0];
  const jie = Object.fromEntries([...jieLine.matchAll(/([一二三四五六七八九])宫(冬至|春分|立冬|立春|夏至|秋分|立夏|立秋)/g)].map((m) => [NUM[m[1]], m[2]]));
  eq(jie, { 1: '冬至', 8: '立春', 3: '春分', 4: '立夏', 9: '夏至', 2: '立秋', 7: '秋分', 6: '立冬' }, '逆顺生死诀八节配宫 8/8（冬至一宫…立春八宫…春分三宫）');
  const jieDoor = { 冬至: '休', 立春: '生', 春分: '伤', 立夏: '杜', 夏至: '景', 立秋: '死', 秋分: '惊', 立冬: '开' };
  eq(Object.entries(jie).filter(([g, j]) => GONG_DOOR[g].door !== jieDoor[j]).length, 0, '八节本宫门名 8/8 与 GONG_DOOR 相符（3震伤/8艮生）');
  ok(flat.includes('阳遁甲子午顺行甲丙戌庚壬') && flat.includes('阴遁甲子午逆行乙丁己辛癸'), '逆顺生死诀阳遁/阴遁篇名在库');
}

/* ---------- 2. 《太乙金镜式经·推八门所主法》8/8 ---------- */
{
  const { body } = readBook('太乙金镜式经');
  ok(body.includes('推八门所主法') && body.includes('开门直干位在西北'), '太乙金镜式经：推八门所主法在库');
  const got = {};
  for (const m of body.matchAll(/(开门|休门?|生门|伤门|杜门|景门|死门|惊门)直(干|坎|艮|震|巽|离|坤|兑)/g)) {
    const door = (m[1].endsWith('门') ? m[1] : m[1] + '门').replace('门', '');
    const gua = m[2] === '干' ? '乾' : m[2];
    got[door] = GUA_GONG[gua];
  }
  eq(Object.keys(got).length, 8, '太乙金镜式经：八门直八卦位八条齐全');
  eq(Object.entries(got).filter(([d, p]) => GONG_DOOR[p].door !== d).length, 0, '太乙金镜式经：八门宫位 8/8 与 GONG_DOOR 相符');
  ok(body.includes('生门直艮位东北') && body.includes('伤门直震位正东'), '太乙金镜式经：生门艮/伤门震原文在库');
}

/* ---------- 3. 《黄帝太乙八门入式秘诀》8/8 ---------- */
{
  const { body } = readBook('黄帝太乙八门入式秘诀');
  const got = {};
  for (const m of body.matchAll(/(休|开|生|伤|杜|景|死|惊)门(坎|乾|艮|震|巽|离|坤|兑)[水金土木火]/g)) got[m[1]] = GUA_GONG[m[2]];
  eq(Object.keys(got).length, 8, '太乙八门入式秘诀：八门配卦八条齐全');
  eq(Object.entries(got).filter(([d, p]) => GONG_DOOR[p].door !== d).length, 0, '太乙八门入式秘诀：八门宫位 8/8 与 GONG_DOOR 相符（生门艮土/伤门震木）');
  ok(body.includes('休门坎水地遁') && body.includes('生门艮土雷遁') && body.includes('伤门震木官遁'), '太乙八门入式秘诀：休坎/生艮/伤震原文在库');
}

/* ---------- 4. 《钦定协纪辨方书》门宫明文 8/8 ---------- */
{
  const { body } = readBook('钦定协纪辨方书');
  ok(body.includes('八门九星定例歌'), '协纪辨方书：八门九星定例歌在库');
  const line = (body.match(/以休门为一白[^\n]*/) || [''])[0];
  const got = {};
  for (const m of line.matchAll(/(休|死|伤|杜|开|惊|生|景)门为([一二三四五六七八九])/g)) got[m[1]] = NUM[m[2]];
  eq(Object.keys(got).length, 8, '协纪辨方书：九宫八门明文八条齐全');
  eq(Object.entries(got).filter(([d, p]) => GONG_DOOR[p].door !== d).length, 0, '协纪辨方书：九宫八门 8/8 与 GONG_DOOR 相符（伤门三碧/生门八白）');
  ok(body.includes('伤门三震位') && body.includes('生任居艮'), '协纪辨方书：八门九星定例歌「伤门三震位…生任居艮」在库');
}

/* ---------- 5. 《遁甲符应经》《奇门宝鉴》互证 ---------- */
{
  const fu = readBook('遁甲符应经');
  ok(fu.flat.includes('生门在八宫') && fu.flat.includes('天冲主三宫'), '遁甲符应经：生门在八宫、天冲主三宫在库');
  const bj = readBook('奇门宝鉴');
  ok(bj.flat.includes('艮宫得生门') && bj.flat.includes('正东为伤门'), '奇门宝鉴：艮宫得生门、正东为伤门在库');
}

/* ---------- 6. qimen-core 同源门宫表同步校正 ---------- */
{
  eq(qimenCore.GONG_DOOR[3], '伤', 'qimen-core 门宫表 3宫伤');
  eq(qimenCore.GONG_DOOR[8], '生', 'qimen-core 门宫表 8宫生');
  const bingYin = qimenCore.zhiFuZhiShi(2, true);
  eq([bingYin.fuGong, bingYin.fuDoor, bingYin.shiGong, bingYin.shiDoor], [8, '生', 3, '伤'], 'qimen-core 丙寅时：值符8生、直使3伤（README 旧误已改）');
  const yiChou = qimenCore.zhiFuZhiShi(1, true);
  eq([yiChou.fuGong, yiChou.fuDoor, yiChou.shiGong, yiChou.shiDoor], [9, '景', 2, '死'], 'qimen-core 乙丑时：值符9景、直使2死');
}

/* ---------- 7. 出处引用与出料 ---------- */
{
  const f = FEATURES.find((x) => x.key === 'taiyi-bamen');
  ok(f && f.source.includes('《黄帝太乙八门逆顺生死诀·阳遁》') && f.source.includes('《黄帝太乙八门逆顺生死诀·阴遁》'), '排太乙门注册表出处含《黄帝太乙八门逆顺生死诀》阳遁/阴遁');
  ok(f && f.source.includes('《太乙金镜式经·推八门所主法》') && f.source.includes('《黄帝太乙八门入式秘诀》') && f.source.includes('《钦定协纪辨方书·八门九星定例歌》'), '排太乙门注册表出处含太乙金镜式经/入式秘诀/协纪定例歌');
  ok(f && f.source.includes('《黄帝太乙八门入式诀·官私备用法》') && f.source.includes('《黄帝太乙八门逆顺生死诀·休门三日移一宫》') && f.source.includes('《太乙金镜式经·推八门占岁计法》'), '排太乙门注册表出处含官私备用法/休门三日移一宫/岁计八门');
  const out = taiyiBamenText({ date: { year: 2005, month: 6, day: 9 }, time: { hour: 0 } }).text;
  ok(out.includes('黄帝太乙八门逆顺生死诀') && out.includes('3震伤') && out.includes('8艮生') && out.includes('已校正'), '排太乙门出料带逆顺生死诀参证与校正说明');
  const outYiYou = taiyiBamenText({ date: { year: 2005, month: 6, day: 30 }, time: { hour: 0 } }).text;
  ok(outYiYou.includes('乙酉（阴日，甲申旬）') && outYiYou.includes('另法') && outYiYou.includes('休门在第 9 宫（离宫）') && outYiYou.includes('本宫门 景'), '排太乙门出料并列 60 日表另法（乙酉休门离九宫）');
  ok(out.includes('岁计八门') && out.includes('开元十二年甲子开门') && out.includes('三十一年甲午休门'), '排太乙门出料带太乙金镜岁计八门与原书算例');
  ok(out.includes('证据档：B（主法起式歌') && out.includes('/ A（另法 60 日表与岁计八门原文直证）'), '排太乙门出料证据档主法 B / 另法 A 分列');
}

/* ---------- 8. 旬首起宫校正（第二十三辑） ---------- */
{
  const yang = [['甲', '子', 1], ['甲', '戌', 3], ['甲', '申', 6], ['甲', '午', 8], ['甲', '辰', 1], ['甲', '寅', 3]];
  eq(yang.filter(([g, z, p]) => taiyiBamenChart(g, z).palace !== p).length, 0, '阳遁六甲旬起宫 6/6 与歌诀相符');
  eq(START_YIN, { 甲子: 9, 甲辰: 9, 甲寅: 7, 甲戌: 7, 甲申: 4, 甲午: 2 }, '阴遁六甲旬起宫表 6/6 与歌诀相符（阴遁用于阴干日）');
  // 阴干日按旬首取阴遁起宫：乙丑（甲子旬 9）→ 8，乙亥（甲戌旬 7）→ 6，乙酉（甲申旬 4）→ 3，
  // 乙未（甲午旬 2）→ 1，乙巳（甲辰旬 9）→ 8，乙卯（甲寅旬 7）→ 6。
  const yinDays = [['乙', '丑', 8], ['乙', '亥', 6], ['乙', '酉', 3], ['乙', '未', 1], ['乙', '巳', 8], ['乙', '卯', 6]];
  eq(yinDays.filter(([g, z, p]) => taiyiBamenChart(g, z).palace !== p).length, 0, '阴干日按旬首起宫 6/6 与结构推导相符');
  eq(taiyiBamenChart('乙', '酉').palace, 3, '非甲日按旬首起宫：乙酉属甲申旬 → 阴遁 4 宫逆一步落 3 宫');
  eq(taiyiBamenChart('丁', '卯').palace, 6, '丁卯属甲子旬 → 阴遁 9 宫逆三步落 6 宫');
}

/* ---------- 9. 原文 60 日表（官私备用法 / 休门三日移一宫） ---------- */
{
  const { body, flat } = readBook('黄帝太乙八门逆顺生死诀');
  let seg = body.slice(body.indexOf('假今八门遁甲起头'), body.indexOf('九天玄女透天关'));
  seg = seg.replace(/己末/g, '己未').replace(/壬戌癸亥/g, '壬戌、癸亥');
  const flatSeg = seg.replace(/\s+/g, '');
  const GUA_P = { 坎: 1, 坤: 2, 震: 3, 巽: 4, 乾: 6, 兑: 7, 艮: 8, 离: 9 };
  const re = /([甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥](?:、[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥])*)休门在(坎|坤|震|巽|乾|兑|艮|离)/g;
  const days = [];
  let m;
  while ((m = re.exec(flatSeg))) {
    const p = GUA_P[m[2]];
    for (const gz of m[1].split('、')) days.push([gz, p]);
  }
  eq(days.length, 60, '逆顺生死诀「休门三日移一宫」60 日表齐全');
  eq(new Set(days.map((d) => d[0])).size, 60, '60 日表六十甲子无重无漏');
  eq(days.filter(([gz, p]) => TAIYI_DAILY_PALACE[gz] !== p).length, 0, '原文 60 日表与 TAIYI_DAILY_PALACE 逐日 60/60 相符');
  eq(Object.keys(TAIYI_DAILY_PALACE).length, 60, 'TAIYI_DAILY_PALACE 共 60 日');
  eq(taiyiBamenDaily('乙', '酉'), { palace: 9, gua: '离', xiuPalace: 9, xiuGua: '离', benGongDoor: '景' }, '乙酉 60 日表：休门在离九宫（本宫景门）');
  eq(taiyiBamenDaily('甲', '子'), { palace: 1, gua: '坎', xiuPalace: 1, xiuGua: '坎', benGongDoor: '休' }, '甲子 60 日表：休门在坎一宫（本宫休门）');
  ok(flat.includes('假今八门遁甲起头') && flat.includes('休门三日移一宫'), '逆顺生死诀 60 日表篇名/口诀在库');

  const inshi = readBook('黄帝太乙八门入式诀');
  ok(inshi.flat.includes('官私备用法'), '入式诀官私备用法篇名在库');
  const CN = { 1: '一', 2: '二', 3: '三', 4: '四', 5: '五', 6: '六', 7: '七', 8: '八', 9: '九' };
  const seq = [1, 2, 3, 4, 6, 7, 8, 9];
  const keys = Object.keys(TAIYI_DAILY_PALACE);
  let found = 0;
  const inshiNorm = inshi.flat.replace(/甲戊/g, '甲戌').replace(/己末/g, '己未');
  for (let g = 0; g < 20; g++) {
    const names = keys.slice(g * 3, g * 3 + 3).join('');
    if (inshiNorm.includes(names + CN[seq[g % 8]] + '宫')) found += 1;
  }
  eq(found, 18, '官私备用法 20 组中 18 组逐字可读（另 2 组底本脱文，见下）');
  ok(inshi.flat.includes('甲子丙寅一宫') && !inshi.flat.includes('甲子乙丑丙寅'), '官私备用法首组脱「乙丑」（照录不改）');
  ok(inshi.flat.includes('癸酉甲戊乙亥四宫'), '官私备用法「甲戌」讹作「甲戊」（照录不改）');
  ok(inshi.flat.includes('丁酉戊戌己亥庚子辛丑壬寅六宫'), '官私备用法「丁酉戊戌己亥」后脱「四宫」而并入壬寅组（照录不改）');
}

/* ---------- 10. 岁计八门（太乙金镜式经） ---------- */
{
  const { body, flat } = readBook('太乙金镜式经');
  const flatN = flat.replace(/嵗/g, '岁');
  ok(flatN.includes('推八门占岁计法'), '太乙金镜式经：推八门占岁计法在库');
  ok(flat.includes('开元十二年甲子即开门为直使') && flat.includes('三十一年甲午') && flat.includes('休门为直使'), '太乙金镜式经：岁计八门原书算例在库');
  eq(taiyiYearDoorOfYear(724).door, '开', '岁计八门：开元十二年甲子（724）开门为直使');
  eq(taiyiYearDoorOfYear(754).door, '休', '岁计八门：三十一年甲午（754）休门为直使');
  eq([taiyiYearDoorOfYear(724).yearsIn, taiyiYearDoorOfYear(754).yearsIn], [1, 1], '岁计八门：两算例均入直门 1 年');
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('taiyi-bamen.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
