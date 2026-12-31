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
import { GONG_DOOR, taiyiBamenChart, taiyiBamen } from '../src/core/taiyi-bamen/index.js';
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
  eq([taiyiBamenChart('乙', '酉').door, taiyiBamenChart('乙', '酉').palace, taiyiBamenChart('乙', '酉').gua], ['生', 8, '艮'], '乙酉阴遁 → 8宫生门艮');
  eq(taiyiBamenChart('乙', '酉').pathDoors, ['景', '生'], '乙酉阴遁所历宫位门序 9景→8生');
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
  const out = taiyiBamenText({ date: { year: 2005, month: 6, day: 9 }, time: { hour: 0 } }).text;
  ok(out.includes('黄帝太乙八门逆顺生死诀') && out.includes('3震伤') && out.includes('8艮生') && out.includes('已校正'), '排太乙门出料带逆顺生死诀参证与校正说明');
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('taiyi-bamen.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
