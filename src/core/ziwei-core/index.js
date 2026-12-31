/**
 * src/core/ziwei-core/index.js —— 紫微斗数（安命身 + 五行局 + 紫微定位 + 十四主星 + 四化）（§26 反推）
 *
 * 规则 ID：05-ziwei-001（安命宫身宫）
 * 原句：《紫微斗数全书》「大抵人命俱从寅上起正月，顺数至本生月止，又自人生月起子时逆至本生时安命，
 *       顺至本生时安身。假如正月生子时就在寅宫安身命，丑时逆转丑安命，顺去卯安身。」
 * 抽取：命宫 = 寅 + (生月-1) - (生时支序)（逆数）；身宫 = 命宫起顺数至生时支序。
 * 规则 ID：05-ziwei-002（五行局与紫微定位）
 * 原句：《紫微斗数全书》「甲己之年丙为首……如甲生人安命在寅却起甲己之年丙为首……
 *       却是火局，酉宫起初一日，就从酉宫起紫微」
 * 抽取：年干五虎遁起寅宫干 → 命宫天干 → 命宫干支纳音定五行局（水二/木三/金四/土五/火六）；
 *       以「五行局 + 农历生日」查起紫微标准盘表（与 src/core/purple-star/chart.js 同一张 ZIWEI_POS）。
 * 规则 ID：05-ziwei-003（十四主星布宫）
 * 原句：《紫微斗数全书》「紫微天机逆行旁，隔一阳武天同当，又隔二位廉贞地，空三复见紫微郎；
 *       天府太阴与贪狼，巨门天相及天梁，七杀空三破军位，八星顺数细推详」
 * 抽取：紫微系（紫/机/日/武/同/廉）逆行布；天府系（府/阴/贪/巨/相/梁/杀/破）顺行布，
 *       天府与紫微以寅申为轴镜像：天府 = (4 − 紫微) mod 12。
 * 规则 ID：05-ziwei-004（四化）
 * 原句：《紫微斗数全书》卷二「安禄权科忌四星变化诀」（甲廉破武阳、乙机梁紫阴、丙同机昌廉、
 *       丁阴同机巨、戊贪阴右机、己武贪梁曲、庚阳武阴同、辛巨阳曲昌、壬梁紫府武、癸破巨阴贪）。
 * 抽取：年干 → 四化星（化禄/化权/化科/化忌），与 purple-star/chart.js 的 HUA 表同源。
 * 证据档：B（三卷本安星诸诀与四化诀皆明文；紫微生日数起式表原文 ASCII 表有转录重日，未逐格机读全符，仍互参标准盘，列 B）
 *
 * 口径说明（2026-12 完善）：
 *   · 五行局不再由年干直接映射，改由「五虎遁命宫干 + 命宫地支 → 六十甲子纳音 → 五行局」，
 *     与主模块 purple-star/chart.js 的「纳音定五行局」口径一致；
 *   · 紫微定位直接复用主模块的 ZIWEI_POS 标准盘表（不再用局数除日数的近似推导）；
 *   · 天府位改用寅申镜像公式 (4 − 紫微) mod 12（旧表 11 项错位，紫微丑/寅/申等宫全偏）；
 *   · 四化表按原书十干十句校正（旧表丙、丁、己、壬四干有误）。
 */
import { ZHI, STEMS, SEXAGENARY, nayinOf, wuHuDun } from '../common/constants.js';
import { emperorStarPosition, heavenlyTreasuryPosition } from '../purple-star/chart.js';

/** 十二宫位序（安十二宫例，自命宫逆行） */
export const GONG = ['命宫', '兄弟', '妻妾', '子女', '财帛', '疾厄', '迁移', '奴仆', '官禄', '田宅', '福德', '父母'];

/** 五行 → 局数（水二局 / 木三局 / 金四局 / 土五局 / 火六局） */
export const JU_OF_WX = { 水: 2, 木: 3, 金: 4, 土: 5, 火: 6 };

/** 旧表别名（保留导出；数值已校正为五行局正名） */
export const GAN_WUXING_JU = JU_OF_WX;

/** 四化表（年干 → 四化星；与 purple-star/chart.js 的 HUA 同源） */
export const SIHUA = {
  甲: { 禄: '廉贞', 权: '破军', 科: '武曲', 忌: '太阳' },
  乙: { 禄: '天机', 权: '天梁', 科: '紫微', 忌: '太阴' },
  丙: { 禄: '天同', 权: '天机', 科: '文昌', 忌: '廉贞' },
  丁: { 禄: '太阴', 权: '天同', 科: '天机', 忌: '巨门' },
  戊: { 禄: '贪狼', 权: '太阴', 科: '右弼', 忌: '天机' },
  己: { 禄: '武曲', 权: '贪狼', 科: '天梁', 忌: '文曲' },
  庚: { 禄: '太阳', 权: '武曲', 科: '太阴', 忌: '天同' },
  辛: { 禄: '巨门', 权: '太阳', 科: '文曲', 忌: '文昌' },
  壬: { 禄: '天梁', 权: '紫微', 科: '天府', 忌: '武曲' },
  癸: { 禄: '破军', 权: '巨门', 科: '太阴', 忌: '贪狼' },
};

/**
 * 安命宫身宫。
 * @param {number} month 生月序（1-12，正月=1）
 * @param {string} hourZhi 生时支（子-亥）
 * @returns {{mingGong:number, shenGong:number}} 地支序（子=0…亥=11）
 */
export function anMingShen(month, hourZhi) {
  const h = ZHI.indexOf(hourZhi);
  if (h < 0 || !Number.isFinite(Number(month))) return null;
  // 寅(2)起正月顺数至生月 → 落宫 = (2 + (month-1)) % 12；再自该宫起子时逆数至生时 → 命宫
  const base = (2 + ((Number(month) - 1) % 12 + 12) % 12) % 12;
  const ming = (base - h + 24) % 12;
  const shen = (base + h) % 12;
  return { mingGong: ming, shenGong: shen };
}

/**
 * 五行局：年干五虎遁起命宫天干 → 命宫干支纳音 → 五行局。
 * @param {string} yearGan 年干
 * @param {string} mingGongZhi 命宫地支（子-亥）
 * @returns {{mingGongGanZhi:string, nayin:string, wuxing:string, ju:number}|null}
 */
export function wuXingJuOf(yearGan, mingGongZhi) {
  const yg = STEMS.findIndex((s) => s.z === yearGan);
  const z = ZHI.indexOf(mingGongZhi);
  if (yg < 0 || z < 0) return null;
  // 五虎遁：寅宫起正月，年干 → 寅宫天干；命宫距寅的偏移
  const off = ((z - 2) % 12 + 12) % 12;
  const mgGanIdx = wuHuDun(yg, off);
  const mgGan = STEMS[mgGanIdx].z;
  const gzIdx = SEXAGENARY.findIndex(([g, b]) => g === mgGan && b === mingGongZhi);
  if (gzIdx < 0) return null;
  const nayin = nayinOf(gzIdx);
  const wuxing = nayin.slice(-1); // 纳音末字即五行
  return { mingGongGanZhi: mgGan + mingGongZhi, nayin, wuxing, ju: JU_OF_WX[wuxing] };
}

/**
 * 紫微定位：五行局 + 农历生日 → 紫微所在宫（0=子…11=亥）。
 * @param {string} yearGan 年干
 * @param {number} day 农历生日（1-30）
 * @param {string} mingGongZhi 命宫地支（子-亥）
 * @returns {{mingGongGanZhi:string, nayin:string, wuxing:string, ju:number, ziweiGong:number}|null}
 */
export function ziweiPosition(yearGan, day, mingGongZhi) {
  const info = wuXingJuOf(yearGan, mingGongZhi);
  if (!info || !Number.isFinite(Number(day))) return null;
  const d = Math.min(30, Math.max(1, Math.round(Number(day))));
  return { ...info, ziweiGong: emperorStarPosition(info.ju, d) };
}

/**
 * 十四主星布宫。
 * 紫微系逆行（固定间隔）：紫微(0)、天机(逆1)、[空]、太阳(逆3)、武曲(逆4)、天同(逆5)、[空]、[空]、廉贞(逆8)
 * 天府系顺行：天府 = (4 − 紫微) mod 12，再 府(0)/阴(顺1)/贪(顺2)/巨(顺3)/相(顺4)/梁(顺5)/杀(顺6)/破(顺10)
 * @param {number} ziweiGong 紫微所在宫（0-11）
 * @returns {Object<string,number>} 星 → 宫
 */
export function anFourteenStars(ziweiGong) {
  const zw = ((ziweiGong % 12) + 12) % 12;
  const stars = {};
  // 紫微系（逆行固定间隔，跨 8 宫：机逆1、太阳逆3、武曲逆4、天同逆5、廉贞逆8）
  stars.紫微 = zw;
  stars.天机 = (zw - 1 + 12) % 12;
  stars.太阳 = (zw - 3 + 12) % 12;
  stars.武曲 = (zw - 4 + 12) % 12;
  stars.天同 = (zw - 5 + 12) % 12;
  stars.廉贞 = (zw - 8 + 12) % 12;
  // 天府宫位：寅申为轴镜像（紫微在寅→天府在寅；紫微在申→天府在申）
  const fuGong = heavenlyTreasuryPosition(zw);
  // 天府系（顺行固定间隔：阴顺1、贪顺2、巨顺3、相顺4、梁顺5、杀顺6、破顺10）
  stars.天府 = fuGong;
  stars.太阴 = (fuGong + 1) % 12;
  stars.贪狼 = (fuGong + 2) % 12;
  stars.巨门 = (fuGong + 3) % 12;
  stars.天相 = (fuGong + 4) % 12;
  stars.天梁 = (fuGong + 5) % 12;
  stars.七杀 = (fuGong + 6) % 12;
  stars.破军 = (fuGong + 10) % 12;
  return stars;
}

export const ziweiCore = { GONG, SIHUA, JU_OF_WX, anMingShen, wuXingJuOf, ziweiPosition, anFourteenStars };
