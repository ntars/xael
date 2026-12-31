/**
 * tests/ziwei-sanjuan.test.js —— 第二十二辑：
 * 以《紫微斗數全書》三卷本逐条对拍：四化十干十诀（C→A）、安星诸诀（C→B，起位表重日如实留缺）、
 * 命宫/身宫/五行局/十四主星/命主/身主/辅星/大限异说。
 */

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import {
  purpleStarChart, SOUL_STAR, BODY_STAR, emperorStarPosition, heavenlyTreasuryPosition,
} from '../src/core/purple-star/chart.js';
import { SIHUA_TABLE, SIHUA_VERSE, SIHUA_VERSE_NOTE, transformationsOf } from '../src/core/purple-star/transformations.js';
import { anMingShen, wuXingJuOf, ziweiPosition, anFourteenStars, SIHUA as CORE_SIHUA } from '../src/core/ziwei-core/index.js';

let pass = 0, fail = 0;
function eq(actual, expected, label) {
  const a = typeof actual === 'object' ? JSON.stringify(actual) : actual;
  const e = typeof expected === 'object' ? JSON.stringify(expected) : expected;
  if (a === e) pass += 1; else { fail += 1; console.error(`✗ ${label}: 期望 ${e}，实际 ${a}`); }
}
function ok(cond, label) { if (cond) pass += 1; else { fail += 1; console.error(`✗ ${label}`); } }

const DIR = new URL('../refs-texts/', import.meta.url);
const dir = fileURLToPath(DIR);
const raw = readFileSync(join(dir, '《紫微斗數全書》-明·羅洪先（題陳希夷）·三卷本.md'), 'utf8');
const han = raw.replace(/[^\u3400-\u4dbf\u4e00-\u9fff]/g, '');
const STEMS = '甲乙丙丁戊己庚辛壬癸';

/* ---------- 1. 四化十干十诀：原文逐条对拍 40/40 ---------- */
{
  ok(han.includes('安禄权科忌四星变化诀'), '三卷本：卷二安禄权科忌四星变化诀篇名在库');
  for (const v of SIHUA_VERSE) ok(han.includes(v), '三卷本：四化诀「' + v + '」在库');
  const map = {
    廉: '廉贞', 破: '破军', 武: '武曲', 阳: '太阳', 机: '天机', 梁: '天梁', 紫: '紫微',
    月: '太阴', 同: '天同', 昌: '文昌', 巨: '巨门', 贪: '贪狼', 弼: '右弼', 曲: '文曲', 日: '太阳',
    阴: '太阴', 府: '天府',
  };
  const expected = {};
  for (let i = 0; i < 10; i += 1) {
    const clause = SIHUA_VERSE[i];
    const stars = [...clause.slice(1, 5)].map((ch) => map[ch]);
    expected[STEMS[i]] = { 禄: stars[0], 权: stars[1], 科: stars[2], 忌: stars[3] };
  }
  eq(SIHUA_TABLE, expected, '四化表：SIHUA_TABLE 十干×四化 40/40 与卷二十诀逐字相符');
  eq(CORE_SIHUA, expected, '四化表：ziwei-core SIHUA 十干×四化 40/40 与卷二十诀逐字相符');
  let bad = 0;
  for (let i = 0; i < 10; i += 1) {
    const c = purpleStarChart({ y: 2024 + i, m: 6, d: 15, h: 10, gender: '男' });
    const got = c.四化;
    if (got.禄 !== expected[STEMS[i]].禄 || got.权 !== expected[STEMS[i]].权 || got.科 !== expected[STEMS[i]].科 || got.忌 !== expected[STEMS[i]].忌) bad += 1;
  }
  eq(bad, 0, '四化表：2024–2033 十干年紫微盘 10/10 与原文表相符');
  eq([SIHUA_TABLE.庚.科, SIHUA_TABLE.壬.科], ['太阴', '天府'], '四化表：庚科太阴（庚日武阴同）、壬科天府（壬梁紫府武，原书）');
  ok(String(SIHUA_VERSE_NOTE).includes('壬干科星原书作天府') && String(SIHUA_VERSE_NOTE).includes('中州通行作左辅'), '四化异说：壬科天府原书/左辅中州并存不合并已注明');
  const tr = transformationsOf({ y: 2032, m: 6, d: 15, h: 10 });
  eq([tr.年干, tr.四化.科, tr.口径.includes('安禄权科忌四星变化诀')], ['壬', '天府', true], '解四化：壬年出天府科、口径引三卷本原文');
}

/* ---------- 2. 安星诸诀：命宫/身宫/五行局/紫微/十四主星/命主/身主/辅星 ---------- */
{
  ok(han.includes('大抵人命俱从寅上起正月顺数至本生月止又自人生月起子时逆至本生时安命顺至本生时安身'), '三卷本：安身命例原文在库');
  ok(han.includes('如甲生人安命在寅却起甲己之年丙为首是丙寅丁卯炉中火却去火局寻某日生期起紫微帝王'), '三卷本：甲命寅火六局起紫微例原文在库');
  ok(han.includes('紫微天机逆行旁隔一阳武天同当又隔二位廉贞地空三复见紫微郎'), '三卷本：安南北斗诸星诀原文在库');
  ok(han.includes('安命主') && han.includes('贪狼子宫巨门丑亥宫禄存寅戌宫文曲卯酉宫廉真申辰宫武曲巳未宫破军午宫'), '三卷本：安命主表原文在库');
  ok(han.includes('安身主') && han.includes('子午人火玲星丑未人天相星寅申人天梁星卯酉人天同星辰戌人文昌星巳亥人天机星'), '三卷本：安身主表原文在库');
  ok(han.includes('安天魁天钺诀') && han.includes('丙丁猪狗位'), '三卷本：安天魁天钺诀（丙丁猪狗位异文）原文在库');
  ok(han.includes('安大限诀') && han.includes('阳男阴女从命前一宫起顺行是父母宫') && han.includes('阴男阳女从命后一宫起逆行是兄弟宫'), '三卷本：安大限诀原文在库（与现行命宫起异说，另记）');
  // 安身命例三个原书例
  eq([anMingShen(1, '子'), anMingShen(1, '丑'), anMingShen(1, '寅')],
    [{ mingGong: 2, shenGong: 2 }, { mingGong: 1, shenGong: 3 }, { mingGong: 0, shenGong: 4 }],
    '安身命例：三原书例（正月子/丑/寅时）6/6 对拍');
  // 五行局 + 紫微起例：甲生人安命寅→丙寅炉中火→火六局→正月初一紫微酉
  const ju = wuXingJuOf('甲', '寅');
  eq([ju.mingGongGanZhi, ju.nayin, ju.wuxing, ju.ju], ['丙寅', '炉中火', '火', 6], '五行局：甲生人安命寅=丙寅炉中火→火六局');
  eq([ziweiPosition('甲', 1, '寅').ziweiGong, emperorStarPosition(6, 1)], [9, 9], '起紫微：火六局正月初一在酉（原书例）');
  // 十四主星相对位置（12 紫微位全对：168/168）
  let starsBad = 0;
  for (let z = 0; z < 12; z += 1) {
    const m = anFourteenStars(z);
    const want = { 紫微: z, 天机: (z + 11) % 12, 太阳: (z + 9) % 12, 武曲: (z + 8) % 12, 天同: (z + 7) % 12, 廉贞: (z + 4) % 12 };
    for (const [k, v] of Object.entries(want)) if (m[k] !== v) starsBad += 1;
    const tf = heavenlyTreasuryPosition(z);
    const want2 = { 天府: tf, 太阴: (tf + 1) % 12, 贪狼: (tf + 2) % 12, 巨门: (tf + 3) % 12, 天相: (tf + 4) % 12, 天梁: (tf + 5) % 12, 七杀: (tf + 6) % 12, 破军: (tf + 10) % 12 };
    for (const [k, v] of Object.entries(want2)) if (m[k] !== v) starsBad += 1;
  }
  eq(starsBad, 0, '安南北斗诸星诀：十二紫微位×十四主星 168/168 全符');
  let tfBad = 0;
  for (let z = 0; z < 12; z += 1) if (heavenlyTreasuryPosition(z) !== (4 - z + 12) % 12) tfBad += 1;
  eq(tfBad, 0, '安天府：寅申为轴镜像 12/12 全符');
  // 命主/身主表
  const soulWant = { 子: '贪狼', 丑: '巨门', 寅: '禄存', 卯: '文曲', 辰: '廉贞', 巳: '武曲', 午: '破军', 未: '武曲', 申: '廉贞', 酉: '文曲', 戌: '禄存', 亥: '巨门' };
  const bodyWant = { 子: '火星', 丑: '天相', 寅: '天梁', 卯: '天同', 辰: '文昌', 巳: '天机', 午: '火星', 未: '天相', 申: '天梁', 酉: '天同', 戌: '文昌', 亥: '天机' };
  eq(SOUL_STAR, soulWant, '安命主：十二命宫支 12/12 与三卷本表相符');
  eq(BODY_STAR, bodyWant, '安身主：十二生年支 12/12 与三卷本表相符');
  // 辅星实例：1990-06-15 0时（庚午年、五月、子时）
  const c = purpleStarChart({ y: 1990, m: 6, d: 15, h: 0, gender: '男' });
  const pos = (name) => { const cell = c.cells.find((x) => (x.辅星 || []).includes(name)); return cell ? cell.支 : null; };
  eq({
    左辅: pos('左辅'), 右弼: pos('右弼'), 文昌: pos('文昌'), 文曲: pos('文曲'),
    天魁: pos('天魁'), 天钺: pos('天钺'), 禄存: pos('禄存'), 擎羊: pos('擎羊'), 陀罗: pos('陀罗'),
    火星: pos('火星'), 铃星: pos('铃星'), 地空: pos('地空'), 地劫: pos('地劫'), 天马: pos('天马'),
  }, {
    左辅: '申', 右弼: '午', 文昌: '戌', 文曲: '辰', 天魁: '丑', 天钺: '未', 禄存: '申', 擎羊: '酉',
    陀罗: '未', 火星: '丑', 铃星: '卯', 地空: '亥', 地劫: '亥', 天马: '申',
  }, '辅星十四曜：1990-06-15 子时（庚午年五月）14/14 与三卷本诸诀相符');
  const c2026 = purpleStarChart({ y: 2026, m: 6, d: 15, h: 0, gender: '男' });
  const p26 = (name) => { const cell = c2026.cells.find((x) => (x.辅星 || []).includes(name)); return cell ? cell.支 : null; };
  eq([p26('天魁'), p26('天钺')], ['亥', '酉'], '天魁天钺：2026 丙年从通行作亥酉（底本作猪狗/亥戌，异文并存）');
  eq([c.命宫.位, c.身宫.位, c.五行局, c.命主星, c.身主星], ['午', '午', '木三局', '破军', '火星'], '排盘实例：1990-06-15 子时 命宫午/身宫午/木三局/命主破军/身主火星');
  // 大限异说：现行命宫起、五行局起岁；原书安大限诀命前一宫/命后一宫
  eq([c.大限[0].宫, c.大限[0].起限, c.大限[1].宫], ['命宫', 3, '父母'], '大限：现行命宫起、水木三局3岁起（通行），原书安大限诀异说另记');
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('ziwei-sanjuan.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
