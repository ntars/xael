/**
 * tests/independent.test.js —— §26 独立术数模块（八宅/紫微/七政/金口诀/六壬/太玄/五运）校验
 *
 * 目标：把各独立模块的「主模块同源口径」钉死，防止再出现命宫纳甲代命卦、
 *   年干直配五行局、南方宿五行错配、五子元遁错干、月将加日支等旧病复发。
 */
import { lifeGuaOf, younianStars, houseChart } from '../src/core/fengshui/index.js';
import { anMingShen, wuXingJuOf, ziweiPosition, anFourteenStars, SIHUA } from '../src/core/ziwei-core/index.js';
import { XIU_WUXING, ZHENG_XIU, ZHENG_XUAN, liMingYuan } from '../src/core/qizheng/index.js';
import { GUI_SHEN, WUZI_DUN, isDayHour, guiShenOf, guiShenAt, renYuanOf, hourGanZhi } from '../src/core/jinkoujue/index.js';
import { liurenCoreChart, fourLessons, keTi } from '../src/core/liuren-core/index.js';
import { SHOU_NAMES, shouIndex, ciPosition, shouName, shouOfDate, xuanLiu } from '../src/core/taixuan/index.js';
import { siTianZaiQuan } from '../src/core/misc/index.js';
import { taixuanText, fengshuiText, jinkoujueText, miscText, jianchuText, lingqiText } from '../src/core/features/render/independent.js';

let pass = 0, fail = 0;
function eq(actual, expected, label) {
  const a = typeof actual === 'object' ? JSON.stringify(actual) : actual;
  const e = typeof expected === 'object' ? JSON.stringify(expected) : expected;
  if (a === e) pass += 1;
  else { fail += 1; console.error(`✗ ${label}: 期望 ${e}，实际 ${a}`); }
}
function ok(cond, label) { if (cond) pass += 1; else { fail += 1; console.error(`✗ ${label}`); } }

/* ============================== fengshui ============================== */
eq(lifeGuaOf(2005, '女').mingGua, '离', '2005 女命卦 = 离（(5+4)%10=9）');
eq(lifeGuaOf(2005, '女').zone, '东四', '命卦离属东四');
eq(lifeGuaOf(1990, '男').mingGua, '坤', '1990 男命卦 = 坤（(11−9)%10=2）');
eq(lifeGuaOf(1984, '男').mingGua, '艮', '1984 男命卦 = 艮');
eq(lifeGuaOf(1984, '女').mingGua, '兑', '1984 女命卦 = 兑');
const yn = younianStars('坎');
eq(Object.keys(yn).length, 8, '游年八星八宫各一（不重不漏）');
eq(yn.坎, '伏位', '坐坎：坎伏位');
eq(yn.巽, '生气', '坐坎：巽生气（协纪翻卦）');
eq(yn.震, '天医', '坐坎：震天医');
eq(yn.离, '延年', '坐坎：离延年');
eq(yn.坤, '绝命', '坐坎：坤绝命');
eq(yn.艮, '五鬼', '坐坎：艮五鬼');
eq(yn.兑, '祸害', '坐坎：兑祸害');
eq(yn.乾, '六煞', '坐坎：乾六煞');
const hc = houseChart('坎');
eq(Object.keys(hc).sort().join(','), '1,2,3,4,6,7,8,9', 'houseChart 覆盖八方八宫（中宫不布）');
eq(new Set(Object.values(hc)).size, 8, 'houseChart 八星无重复');

/* ============================== ziwei-core ============================== */
eq(anMingShen(1, '子'), { mingGong: 2, shenGong: 2 }, '正月子时命身同宫在寅');
const jx = wuXingJuOf('甲', '寅');
eq(jx.mingGongGanZhi, '丙寅', '甲年五虎遁命宫寅 = 丙寅');
eq(jx.nayin, '炉中火', '丙寅纳音炉中火');
eq(jx.ju, 6, '炉中火 → 火六局');
eq(ziweiPosition('甲', 1, '寅').ziweiGong, 9, '火六局初一紫微在酉（ZIWEI_POS[6][0]）');
const stars = anFourteenStars(9);
eq(stars.紫微, 9, '紫微在酉');
eq(stars.天府, (4 - 9 + 12) % 12, '天府 = (4 − 紫微) mod 12（寅申镜像）');
eq(stars.破军, (stars.天府 + 10) % 12, '破军 = 天府顺十');
eq(stars.天机, 8, '天机 = 紫微逆一');
eq(SIHUA.丙.禄, '天同', '丙干天同化禄');
eq(SIHUA.丙.科, '文昌', '丙干文昌化科');
eq(SIHUA.丁.忌, '巨门', '丁干巨门化忌');
eq(SIHUA.己.忌, '文曲', '己干文曲化忌');
eq(SIHUA.壬.科, '天府', '壬干天府化科（原书「壬梁紫府」）');

/* ============================== qizheng ============================== */
eq(XIU_WUXING.鬼, '金', '鬼金羊（南方七宿）');
eq(XIU_WUXING.柳, '土', '柳土獐');
eq(XIU_WUXING.星, '日', '星日马');
eq(XIU_WUXING.翼, '火', '翼火蛇');
eq(XIU_WUXING.轸, '水', '轸水蚓');
eq(liMingYuan('张').yuan, '偏垣', '张月鹿为太阴偏垣（非正垣）');
eq(liMingYuan('房').yuan, '正垣', '房日兔为火之正垣（卯宫）');
eq(liMingYuan('鬼').zheng, '月', '未宫鬼度为太阴正垣');
ok(Object.keys(ZHENG_XIU).length === 11, '正垣宿 11 项（原文明列）');
for (const [xy, list] of Object.entries(ZHENG_XUAN)) ok(list.length === 4, `七政 ${xy} 各躔四宿`);

/* ============================== jinkoujue ============================== */
eq(GUI_SHEN.乙, { 昼: '子', 夜: '申' }, '乙己日旦治神后、暮治传送');
eq(GUI_SHEN.己, { 昼: '子', 夜: '申' }, '己日同乙（「乙己鼠猴乡」）');
eq(GUI_SHEN.壬, { 昼: '巳', 夜: '卯' }, '壬癸蛇（日）兔（夜）');
eq(GUI_SHEN.辛, { 昼: '午', 夜: '寅' }, '六辛逢马虎');
eq(WUZI_DUN.戊, '壬', '戊癸是壬子');
eq(WUZI_DUN.癸, '壬', '癸日子时起壬');
eq(WUZI_DUN.丁, '庚', '丁壬庚子居');
eq(isDayHour(3), true, '卯时属昼');
eq(isDayHour(8), true, '申时属昼');
eq(isDayHour(9), false, '酉时属夜');
eq(isDayHour(2), false, '寅时属夜');
eq(guiShenOf('丙', 6), { day: '昼', gui: '亥', dir: 1 }, '丙日午时贵人亥、顺行');
eq(guiShenAt('丙', 6, '申').name, '玄武', '丙日昼贵亥顺数至申 = 玄武（第九位）');
eq(renYuanOf('丙', '申'), '丙', '丙日子时起戊，遁至申得丙（丙辛生戊子）');
eq(hourGanZhi('丙', 6), { gan: '甲', zhi: '午' }, '丙日午时 = 甲午');

/* ============================== liuren-core ============================== */
const fl = fourLessons('辛', '巳', '亥', '子');
eq(fl.ke1, '酉', '辛日寄戌，亥将加子：干上神酉');
eq(fl.ke3, '辰', '支巳上神辰');
eq(fl.ke2Up, '申', '干阴上神申');
eq(fl.ke4Up, '卯', '支阴上神卯');
const lr = liurenCoreChart('辛', '巳', '亥', '子');
eq(lr.三传, ['卯', '寅', '丑'], '三传卯寅丑（上克下取上神为初传，中末取天盘上神）');
eq(lr.课体, '元首', '上克下名元首');
eq(keTi({ chu: '辰', zhong: '卯', mo: '寅' }).length, 0, '三传五行不一 → 无专旺课体');
const fy = liurenCoreChart('甲', '子', '子', '子');
eq(fy.三传, ['寅', '巳', '申'], '伏吟取刑：甲日寅巳申三刑（非顺推同支）');
eq(fy.课体, '伏吟', '伏吟课体');
const fan = liurenCoreChart('甲', '子', '午', '子');
eq(fan.课体, '返吟', '月将与占时相冲 → 返吟课体');

/* ============================== taixuan ============================== */
eq(SHOU_NAMES.length, 81, '太玄八十一首首名齐备');
eq(shouName(1), '中', '第一首中');
eq(shouName(9), '狩', '第九首狩');
eq(shouName(81), '养', '第八十一首养');
eq(shouIndex(3, 3, 3, 3).idx, 81, '方州部家全 3 → 第 81 首');
eq(shouIndex(1, 1, 1, 1).idx, 1, '全 1 → 第 1 首');
eq(ciPosition(1, 1, 1, 1, 9).ciNo, 9, '第一首上九 = 全经第 9 赞');
eq(ciPosition(3, 3, 3, 3, 9).ciNo, 729, '第八十一首上九 = 第 729 赞');
const td = shouOfDate(2005, 6, 9);
eq([td.shouIdx, td.shouName, td.ciIdx, td.ciName, td.ciNo], [38, '盛', 8, '次八', 341], '2005-06-09 太玄起首：盛·次八');
eq(xuanLiu(1, 1), { 位: '初一', 首阴阳: '阳', 昼夜: '昼' }, '阳家初一为昼');
eq(xuanLiu(1, 2), { 位: '初一', 首阴阳: '阴', 昼夜: '夜' }, '阴家初一为夜');
eq(xuanLiu(8, 2), { 位: '次八', 首阴阳: '阴', 昼夜: '昼' }, '阴家次八为昼');

/* ============================== misc / 五运六气 ============================== */
eq(siTianZaiQuan('酉').司天, '阳明', '卯酉年阳明燥金司天');
eq(siTianZaiQuan('酉').在泉, '少阴', '卯酉年少阴君火在泉');
eq(siTianZaiQuan('午').在泉, '阳明', '子午年阳明在泉');
eq(siTianZaiQuan('丑').在泉, '太阳', '丑未年太阳在泉');

/* ============================== 出料层读真实历元 ============================== */
const ent = { date: { year: 2005, month: 6, day: 9 }, time: { hour: 0, minute: 0 }, gender: 'female' };
ok(taixuanText(ent).text.includes('第 38 首「盛」'), '太玄出料按历元起首（盛·次八）');
ok(fengshuiText(ent).text.includes('2005 年生女 → 命卦「离」'), '八宅出料按生年与性别起命卦');
ok(jinkoujueText(ent).text.includes('甲子'), '金口诀出料按日柱甲子起四位');
ok(miscText(ent).text.includes('司天 阳明（燥）／在泉 少阴'), '五运六气出料按岁支酉起司天在泉');
ok(jianchuText(ent).text.includes('日柱 甲子'), '建除出料按日柱甲子值神');
ok(lingqiText(ent).text.includes('历元起数'), '灵棋出料按历元起三数');

export const passed = pass;
export const failed = fail;
export function run() { return { passed: pass, failed: fail }; }

if (fail) { console.error(`independent: 通过 ${pass} 项，失败 ${fail} 项`); process.exitCode = 1; }
else console.log(`independent: 通过 ${pass} 项，失败 0 项`);
