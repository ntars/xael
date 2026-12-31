/**
 * src/core/taiyi-bamen/index.js —— 黄帝太乙八门入式（§26 反推）
 *
 * 规则 ID：08-taiyi-001（阳卦顺行 / 阴卦逆行起式）
 * 原句：《黄帝太乙八门入式诀》「阳卦顺行门则逆干：甲子甲辰常起一，甲寅甲戌三宫出，甲申六宫甲午八，得之顺行无不吉。」
 *       「阴卦逆行门则顺干：甲子甲辰离九宫，甲寅甲戌兑七首，甲申四宫甲午二，从九至一名逆行。」
 * 抽取：
 *   · 以日干入式。六个「甲」日（甲子/甲戌/甲申/甲午/甲辰/甲寅）各有固定起始宫：
 *     阳卦（顺行）：甲子·甲辰→1 宫（坎），甲寅·甲戌→3 宫（震），甲申→6 宫（乾），甲午→8 宫（艮）；
 *     阴卦（逆行）：甲子·甲辰→9 宫（离），甲寅·甲戌→7 宫（兑），甲申→4 宫（巽），甲午→2 宫（坤）。
 *   · 非甲日：取其所属旬首（甲子/甲戌/甲申/甲午/甲辰/甲寅）之起始宫，本干从甲推进干序；
 *     阳日顺行、阴日逆行，逐宫落八门。此推进步法为结构推导，原书无逐日配干明文。
 *     （2026-12-31 第二十三辑校正：旧实现以「甲+日支」取起始宫，非甲日多落空回退 9/1；
 *      歌诀六甲日起宫是按旬首，现改为按日干支所属旬首起宫。）
 *   · 洛书九宫配八门：1坎休 / 8艮生 / 3震伤 / 4巽杜 / 5中 / 6乾开 / 2坤死 / 7兑惊 / 9离景。
 *     （2026-12-31 校正：旧实现误作 3生/8伤，与《黄帝太乙八门逆顺生死诀》阳遁「甲戌三伤、甲午八生」、
 *     《太乙金镜式经》推八门所主法「生门直艮位东北……伤门直震位正东」、《黄帝太乙八门入式秘诀》
 *     「生门艮土雷遁……伤门震木官遁」、《钦定协纪辨方书》八门九星定例歌「伤门三震位……生任居艮」、
 *     《遁甲符应经》「生门在八宫」、《奇门宝鉴》「艮宫得生门」「正东为伤门」六证皆不合；已改。）
 *   · 三奇合门：所落门若值三奇（乙丙丁）则吉（「合乙丙丁便是吉，门值三奇宜出行」）。
 *
 * 另法（原文 60 日表，异说并存不合并）：
 *   · 《黄帝太乙八门入式诀》「官私备用法」列六十甲子逐日所值宫（3 日一宫，序 1,2,3,4,6,7,8,9）；
 *   · 《黄帝太乙八门逆顺生死诀》「假今八门遁甲起头，休门三日移一宫」列同表，并明言「休门在坎/坤/…」。
 *     两表互证 60/60 全符；入式诀本有脱文（「甲子丙寅一宫」脱乙丑、「丁酉…壬寅六宫」脱「四宫」），
 *     以逆顺生死诀完整表为准，底本讹字「己末」按「己未」解析，不改底本。
 *   · 岁计八门：《太乙金镜式经》「推八门占岁计法」「置上元甲子以来距所求积年求岁计八门以大游纪法
 *     七百二十去之不尽以三分纪法二百四十除之余以三十约之为直门数……命起开门以次休生门左行八门」，
 *     原书算例：开元十二年甲子开门为直使、三十一年甲午休门为直使（2/2 对拍）。
 *
 * 证据档：B（主法：入式歌六甲起宫/门宫/八节逐条对拍；非甲日推进为结构推导）
 *         / A（另法：官私备用法与休门三日移一宫 60 日表逐条对拍 60/60；岁计八门原书算例 2/2）。
 */
import { GAN, ZHI, SEXAGENARY } from '../common/constants.js';
import { taiyiJinianOfYear } from '../taiyi-jing/index.js';

/** 洛书九宫 → 八门 + 八卦（5 中宫不立门） */
export const GONG_DOOR = {
  1: { door: '休', gua: '坎' },
  2: { door: '死', gua: '坤' },
  3: { door: '伤', gua: '震' },
  4: { door: '杜', gua: '巽' },
  5: { door: null, gua: '中' },
  6: { door: '开', gua: '乾' },
  7: { door: '惊', gua: '兑' },
  8: { door: '生', gua: '艮' },
  9: { door: '景', gua: '离' },
};

/** 八门 → 宫位（反向） */
export const DOOR_GONG = Object.fromEntries(
  Object.entries(GONG_DOOR).map(([g, v]) => [v.door, Number(g)]).filter(([d]) => d)
);

/** 三奇（乙丙丁） */
export const SAN_QI = ['乙', '丙', '丁'];

/**
 * 六个「甲」日的起始宫（歌诀明文）。
 * 阳卦顺行：甲子/甲辰→1，甲寅/甲戌→3，甲申→6，甲午→8。
 * 阴卦逆行：甲子/甲辰→9，甲寅/甲戌→7，甲申→4，甲午→2。
 */
const START_YANG = { 甲子: 1, 甲辰: 1, 甲寅: 3, 甲戌: 3, 甲申: 6, 甲午: 8 };
const START_YIN = { 甲子: 9, 甲辰: 9, 甲寅: 7, 甲戌: 7, 甲申: 4, 甲午: 2 };

/** 六十甲子序号（0-59） */
function gzIndex(gan, zhi) {
  const i = SEXAGENARY.findIndex(([g, z]) => g === gan && z === zhi);
  return i < 0 ? null : i;
}

/** 天干阴阳（0=阳,1=阴） */
function ganYin(gan) {
  const i = GAN.indexOf(gan);
  return i < 0 ? null : (i % 2 === 0 ? 0 : 1);
}

/** 日干支所属旬首（甲子/甲戌/甲申/甲午/甲辰/甲寅） */
function xunHead(gan, zhi) {
  const i = gzIndex(gan, zhi);
  if (i === null) return null;
  return SEXAGENARY[i - (i % 10)];
}

/** 九宫线性循环推进（1-9，顺 dir=+1 / 逆 dir=-1，1 与 9 相邻回卷） */
function advancePalace(p, dir, steps) {
  let cur = p;
  for (let k = 0; k < steps; k++) {
    cur = dir > 0 ? (cur % 9) + 1 : (cur <= 1 ? 9 : cur - 1);
  }
  return cur;
}

/**
 * 日干支 → 八门入式（起式歌法）。
 * 口径（依歌诀）：以日干支所属旬首（甲子/甲戌/甲申/甲午/甲辰/甲寅）定起始宫，
 * 本干从甲推进 steps = 干序(0-9)；甲日 steps=0 直接用起始宫。
 * 阳日顺行、阴日逆行；九宫按 1-9 线性回卷（中宫 5 不参与顺逆，落 5 记中宫不立门）。
 * @param {string} gan 日干（甲-癸）
 * @param {string} zhi 日支（子-亥）
 */
export function taiyiBamenChart(gan, zhi) {
  const yi = ganYin(gan);
  if (yi === null || !ZHI.includes(zhi)) return null;
  const yinYang = yi === 0 ? '阳' : '阴';
  const yin = yi === 1; // 阴卦逆行
  const startTable = yin ? START_YIN : START_YANG;
  const head = xunHead(gan, zhi);
  if (!head) return null;
  const xun = head[0] + head[1];
  const start = startTable[xun] ?? (yin ? 9 : 1);
  // 推进步数 = 干序（甲=0，乙=1，…癸=9）
  const steps = GAN.indexOf(gan);
  const dir = yin ? -1 : 1;
  const palace = advancePalace(start, dir, steps);
  const gd = GONG_DOOR[palace] || { door: null, gua: '中' };
  const sanQi = SAN_QI.includes(gan);
  // 路径：从起始宫逐步推到落宫（记录各宫门）
  const path = [start];
  let cur = start;
  for (let k = 0; k < steps; k++) {
    cur = advancePalace(cur, dir, 1);
    path.push(cur);
  }
  return {
    palace,
    door: gd.door,
    gua: gd.gua,
    sanQi,
    sanQiText: sanQi ? `门值${gan}（三奇），宜出行` : '门不值三奇',
    yinYang,
    xun,
    start,
    path,
    pathDoors: path.map((p) => GONG_DOOR[p]?.door || '中'),
  };
}

/**
 * 六十甲子逐日休门宫（原文 60 日表，3 日一宫）。
 * 依《黄帝太乙八门逆顺生死诀》「假今八门遁甲起头，休门三日移一宫」与
 * 《黄帝太乙八门入式诀》「官私备用法」同表：甲子乙丑丙寅坎一、丁卯戊辰己巳坤二、……
 * 宫序 1,2,3,4,6,7,8,9（不游中五），每宫 3 日，60 日一周。
 */
const DAILY_SEQ = [1, 2, 3, 4, 6, 7, 8, 9];
export const TAIYI_DAILY_PALACE = Object.fromEntries(
  SEXAGENARY.map(([g, z], i) => [g + z, DAILY_SEQ[Math.floor(i / 3) % 8]])
);

/**
 * 日干支 → 原文 60 日表休门所在宫（另法，与起式歌法异说并存）。
 * 表给的是「休门」所在宫；本宫门名另见 GONG_DOOR（如休门在坤二，坤二本宫门为死）。
 * @returns {{palace:number, gua:string, xiuPalace:number, xiuGua:string, benGongDoor:string}|null}
 */
export function taiyiBamenDaily(gan, zhi) {
  const palace = TAIYI_DAILY_PALACE[gan + zhi];
  if (!palace) return null;
  const gd = GONG_DOOR[palace];
  return {
    palace,
    gua: gd.gua,
    xiuPalace: palace,
    xiuGua: gd.gua,
    benGongDoor: gd.door,
  };
}

/**
 * 岁计八门直门（《太乙金镜式经》「推八门占岁计法」）。
 * 原句：「置上元甲子以来距所求积年求岁计八门，以大游纪法七百二十去之不尽，以三分纪法二百四十除之，
 *   余以三十约之为直门数，不尽即直门所入年。命起开门以次休生门左行八门，周而复始。」
 * 门序：开、休、生、伤、杜、景、死、惊（八门左行周而复始）。
 * 原书算例：开元十二年甲子（724）开门为直使，三十一年甲午（754）休门为直使。
 */
export const TAIYI_YEAR_DOORS = ['开', '休', '生', '伤', '杜', '景', '死', '惊'];
export function taiyiYearDoorOfJinian(jinian) {
  let n = Number(jinian);
  if (!Number.isFinite(n)) return null;
  n = ((n % 720) + 720) % 720;
  n = ((n % 240) + 240) % 240;
  const doorIndex = Math.floor(n / 30) % 8;
  return { door: TAIYI_YEAR_DOORS[doorIndex], doorIndex, yearsIn: n % 30, residue: n };
}
export function taiyiYearDoorOfYear(year) {
  const j = taiyiJinianOfYear(year);
  const r = taiyiYearDoorOfJinian(j);
  return r ? { ...r, jinian: j, year: Number(year) } : null;
}

export const taiyiBamen = {
  taiyiBamenChart,
  taiyiBamenDaily,
  taiyiYearDoorOfJinian,
  taiyiYearDoorOfYear,
  GONG_DOOR,
  DOOR_GONG,
  SAN_QI,
  START_YANG,
  START_YIN,
  TAIYI_DAILY_PALACE,
  TAIYI_YEAR_DOORS,
};
