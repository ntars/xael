/**
 * src/core/fengshui/index.js —— 八宅风水（命卦 + 东西四宅 + 大游年八星 + 命宅相配）（§26 反推）
 *
 * 规则 ID：03-fengshui-001（命卦计算）
 * 原句：《钦定协纪辨方书》「阳宅之法以干兑为老阳艮坤为老阴离震为少阴巽坎为少阳二老相配为西四宅二少相配为东四宅东西各自相配为吉交错相配为凶」
 * 抽取：命卦 = 出生年后两位反复相加至一位数，男 (11 − s) % 10、女 (s + 4) % 10，得 5 男寄艮女寄坤；
 *   二老=西四（乾坤艮兑）、二少=东四（离震巽坎）。
 * 规则 ID：03-fengshui-002（游年八星）
 * 原句：《钦定协纪辨方书》卷二·大游年变卦「乾上爻变为兑为贪狼，兑中爻变为震为五鬼，震下爻变为坤为武曲……」
 * 抽取：坐卦（本卦）以「上、中、下、中、上、中、下、中」逐爻翻变，依次得生气(贪狼)/五鬼(廉贞)/
 *   延年(武曲)/六煞(文曲)/祸害(禄存)/天医(巨门)/绝命(破军)/伏位(辅弼)，八星各占一宫。
 * 规则 ID：03-fengshui-003（命宅相配）
 * 原句：《钦定协纪辨方书》「东西各自相配为吉交错相配为凶」
 * 抽取：命卦组（东四/西四）与宅卦组相同=吉，交错=凶。
 * 规则 ID：03-fengshui-004（游年星布八方）
 * 原句：《钦定协纪辨方书》坐卦起游年，按后天八卦方位布八方。
 * 抽取：坐卦 → 八方各落何游星。
 * 证据档：B（八宅游年表与命卦法明文；吉凶细断需互参，列 B）
 *
 * 阳宅十书参证（2026-12-31 入藏《阳宅十书》十篇全文后接入）：
 *   · 《阳宅十书》論福元第二：「震巽坎離福德為東四位生人，乾坤艮兌福德為西四位生人」——
 *     与本模块 ZONING 东四（坎离震巽）/西四（乾坤艮兑）逐卦相符；同篇「三元甲子福德宮定局」
 *     180 年表与 geomancy/eight-mansions.js lifeGuaSanYuan 逐条对拍全符（中五男寄坤女寄艮依原文）。
 *   · 《阳宅十书》論大遊年第三：大游年歌八句（乾六天五禍絕延生……）与 YOU 表 56 格全符；
 *     吉星三（生气贪狼木、延年武曲金、天医巨门土）、凶星五（祸害禄存土、六煞文曲水、
 *     五鬼廉贞火、绝命破军金、辅弼木）与本模块星名五行相符；九星禍福訣以伏位为吉，
 *     与《玉匣記》左輔次凶、右所屬無定两说并存。
 *
 * 口径说明（2026-12 完善）：
 *   · 命卦与游年八星直接复用 src/core/geomancy/eight-mansions.js 的同一份实现（lifeGua / YOU），
 *     该模块的翻卦法已与《钦定协纪辨方书》卷二·大游年变卦逐卦复算对拍（见 tests/geomancy.test.js）。
 *     早前本文件用「命宫地支纳甲」取命卦、用五行生克近似排游星，会出现两星同宫、与八宅主模块
 *     口径冲突，现改为同源实现；旧法保留为 lifeGuaByMingGong()，仅作另一派对照。
 */
import { ZHI } from '../common/constants.js';
import { lifeGua, YOU, GONG as GONG8 } from '../geomancy/eight-mansions.js';

/** 八宅命卦对应后天方位宫位（1-9 洛书） */
export const GUA_GONG = { 乾: 6, 兑: 7, 离: 9, 震: 3, 巽: 4, 坎: 1, 艮: 8, 坤: 2 };
export const GONG_NAME = { 1: '坎', 2: '坤', 3: '震', 4: '巽', 5: '中', 6: '乾', 7: '兑', 8: '艮', 9: '离' };

/** 二老/二少 → 东西四宅（协纪明文） */
export const YINYANG = { 乾: '老阳', 兑: '老阳', 艮: '老阴', 坤: '老阴', 离: '少阴', 震: '少阴', 巽: '少阳', 坎: '少阳' };
export const ZONING = { 老阳: '西四', 老阴: '西四', 少阴: '东四', 少阳: '东四' };

/**
 * 命卦（东西四命）：由出生年份与性别推命卦。
 * 口径与 src/core/geomancy/eight-mansions.js 的 lifeGua() 同源：
 *   年后两位反复相加至一位数 s → 男 (11 − s) % 10、女 (s + 4) % 10；
 *   得 5 男寄艮(8)、女寄坤(2)；男得 10 作离(9)、女得 10 作坎(1)。
 * @param {number} year 出生年份（公历）
 * @param {'男'|'女'|'male'|'female'} sex 性别
 * @returns {{mingGua:string, yinYang:string, zone:string, gong:number, 年数字:number}}
 */
export function lifeGuaOf(year, sex = '男') {
  if (!Number.isFinite(Number(year))) return null;
  const g = (sex === '女' || sex === 'female') ? '女' : '男';
  const mg = lifeGua(Number(year), g);
  const gua = mg.卦;
  return {
    mingGua: gua,
    yinYang: YINYANG[gua],
    zone: mg.东西命 + '四',
    gong: mg.命卦数,
    年数字: mg.年数字,
  };
}

/**
 * 命宫纳甲法（另一派，仅作对照，不作默认）。
 * 命宫地支 → 纳甲卦（乾纳甲子、坤纳乙未、震纳庚、巽纳辛、坎纳癸、离纳丙、艮纳丙、兑纳丁）。
 * @param {number} mingGong 命宫地支序（0=子）
 * @param {'男'|'女'} sex 性别（此派仅取卦，性别不改变结果）
 */
export function lifeGuaByMingGong(mingGong, sex = '男') {
  const b = ZHI.map((x) => x.z);
  const gz = b[((mingGong % 12) + 12) % 12];
  const NAJIA = { 子: '乾', 午: '坤', 寅: '震', 卯: '巽', 巳: '艮', 申: '乾', 酉: '兑', 辰: '坤', 戌: '坤', 丑: '坤', 未: '坤' };
  const gua = NAJIA[gz] || '乾';
  const yy = YINYANG[gua];
  return { mingGua: gua, yinYang: yy, zone: ZONING[yy], gong: GUA_GONG[gua] };
}

/**
 * 宅卦（东西四宅）：坐向取卦。
 * @param {string} houseGua 坐卦（坎/艮/震/巽/乾/兑/坤/离）
 * @returns {{zone:string, yinYang:string, gong:number}}
 */
export function houseGuaOf(houseGua) {
  const yy = YINYANG[houseGua];
  if (!yy) return null;
  return { houseGua, yinYang: yy, zone: ZONING[yy], gong: GUA_GONG[houseGua] };
}

/**
 * 命宅相配：命卦组与宅卦组。
 * @param {string} lifeGua 命卦
 * @param {string} houseGua 宅卦
 * @returns {{lifeZone:string, houseZone:string, verdict:string}}
 */
export function lifeHouseMatch(lifeGua, houseGua) {
  const lz = ZONING[YINYANG[lifeGua]], hz = ZONING[YINYANG[houseGua]];
  if (!lz || !hz) return null;
  return { lifeZone: lz, houseZone: hz, verdict: lz === hz ? '东西相配，吉' : '东西交错，凶' };
}

/** 游星吉凶（四吉/四凶） */
export const YOUSTAR_LUCK = { 伏位: '平', 生气: '吉', 天医: '吉', 延年: '吉', 绝命: '凶', 五鬼: '凶', 祸害: '凶', 六煞: '凶' };

/**
 * 游年八星（坐卦推八方）——《钦定协纪辨方书》卷二·大游年变卦翻卦法。
 * 与 geomancy/eight-mansions.js 的 YOU 表同源：星 → 落宫（洛书数），八星各占一宫、不重不漏。
 * @param {string} seat 坐卦
 * @returns {Object<string,string>|null} 卦 → 游星
 */
export function younianStars(seat) {
  const you = YOU[seat];
  if (!you) return null;
  const out = {};
  for (const [star, gong] of Object.entries(you)) {
    const gua = GONG8[gong]?.卦;
    if (gua) out[gua] = star;
  }
  return out;
}

/**
 * 坐卦布八方（后天九宫）。
 * @param {string} seat 坐卦
 * @returns {Object<number,string>|null} 宫位(1-9) → 游星
 */
export function houseChart(seat) {
  const you = YOU[seat];
  if (!you) return null;
  const chart = {};
  for (const [star, gong] of Object.entries(you)) chart[gong] = star;
  return chart;
}

export const fengshui = {
  GUA_GONG, GONG_NAME, YINYANG, ZONING,
  lifeGuaOf, lifeGuaByMingGong, houseGuaOf, lifeHouseMatch, younianStars, houseChart,
  YOUSTAR_LUCK,
};
