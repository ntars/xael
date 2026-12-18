/**
 * src/core/liuren-core/index.js —— 大六壬（天地盘 + 四课 + 九宗门发三传 + 课体）（§26 反推）
 *
 * 规则 ID：08-liuren-001（四课装法）
 * 原句：《六壬大全》卷一·入手法「甲课寅兮乙课辰，丙戊课巳不须论，丁己课未庚申上，辛戌壬亥是其真，癸课原来丑宫坐」；
 *   《六壬大全》卷一·起例「月将加时」。
 * 抽取：天盘 = 月将加占时（地盘 X 位上的天盘 = (X + 月将序 − 占时序) mod 12）；
 *   四课 = 干阳（日干寄宫上神）/干阴（干上神之上神）/支阳（日支上神）/支阴（支上神之上神）。
 * 规则 ID：08-liuren-002（取用初传 / 九宗门）
 * 原句：《六壬大全》卷一·起例九宗门：伏吟 → 返吟 → 贼克（上克下元首 / 下贼上重审）→ 比用（知一）
 *   → 涉害（见机/察微/缀瑕）→ 遥克（神遥克日蒿矢、日遥克神弹射）→ 别责 → 昴星 → 八专。
 * 抽取：直接复用 src/core/six-ren/three-transmissions.js 的九宗门实现（与六壬主模块同一口径）。
 * 规则 ID：08-liuren-003（三传 / 课体）
 * 原句：《六壬大全》卷一·起例「初传既定，中传取初传上神，末传取中传上神」；
 *   《六壬大全》课经集十课正名（元首/重审/知一/涉害/遥克/昴星/别责/八专/伏吟/返吟）。
 * 抽取：三传由九宗门输出（中传=天盘[初]、末传=天盘[中]；伏吟取刑冲、返吟取冲、八专另算）；
 *   课体取十课正名，五行专旺另标润下/炎上/曲直/从革/稼穑。
 * 证据档：B（六壬断案取传/课体条文皆明文；逐式发用细则需互参全书，列 B）
 *
 * 口径说明（2026-12 完善）：
 *   · 天盘改「月将加占时」（旧代码误作「月将加日支」，四课全盘错位）；
 *   · 四课补齐干阴/支阴两课（旧代码只给干阳/支阳，二四课写成日干/日支本身）；
 *   · 发用改走完整九宗门（旧代码只按「贼克>重审>遥克」粗判，且遥克误扫全地支）；
 *   · 三传改由九宗门定初传后取天盘上神（旧代码按阳顺阴逆顺推，非六壬法）；
 *   · 课体修正数组下标误用（旧代码对字符串支名做索引运算）。
 */
import { STEMS, BRANCHES, GAN_WX_MAP, ZHI_WX_MAP } from '../common/constants.js';
import { STEM_LODGING } from '../six-ren/tables.js';
import { threeTransmissions as nineMen } from '../six-ren/three-transmissions.js';

const G = STEMS.map((x) => x.z);
const B = BRANCHES.map((x) => x.z);

/**
 * 天盘：月将加占时。
 * @param {string} jiangBranch 月将支
 * @param {string} hourBranch 占时支
 * @returns {number[]|null} tian[地盘支序] = 天盘支序
 */
export function buildTian(jiangBranch, hourBranch) {
  const M = B.indexOf(jiangBranch), T = B.indexOf(hourBranch);
  if (M < 0 || T < 0) return null;
  const tian = [];
  for (let x = 0; x < 12; x += 1) tian[x] = ((x + M - T) % 12 + 12) % 12;
  return tian;
}

/**
 * 四课装法。
 * @param {string} dayGan 日干
 * @param {string} dayBranch 日支
 * @param {string} jiangBranch 月将支
 * @param {string} hourBranch 占时支
 * @returns {{ke1:string,ke2:string,ke3:string,ke4:string,upGan:string,upZhi:string,lessons:Array,tian:number[]}|null}
 */
export function fourLessons(dayGan, dayBranch, jiangBranch, hourBranch) {
  const gi = G.indexOf(dayGan), zi = B.indexOf(dayBranch);
  if (gi < 0 || zi < 0) return null;
  const tian = buildTian(jiangBranch, hourBranch);
  if (!tian) return null;
  const jigong = STEM_LODGING[gi];
  const lessons = [
    { 位: jigong, 上: tian[jigong], isGan: true },
    { 位: tian[jigong], 上: tian[tian[jigong]] },
    { 位: zi, 上: tian[zi] },
    { 位: tian[zi], 上: tian[tian[zi]] },
  ];
  return {
    ke1: B[lessons[0].上], ke2: dayGan, ke3: B[lessons[2].上], ke4: dayBranch,
    ke2Up: B[lessons[1].上], ke4Up: B[lessons[3].上],
    upGan: B[lessons[0].上], upZhi: B[lessons[2].上],
    lessons, tian,
  };
}

/**
 * 完整排盘：四课 + 九宗门发三传 + 课体。
 * @param {string} dayGan @param {string} dayBranch @param {string} jiangBranch @param {string} hourBranch
 * @returns {{fourLessons:Object, 三传:string[], 发用:string, 课体:string}|null}
 */
export function liurenCoreChart(dayGan, dayBranch, jiangBranch, hourBranch) {
  const fl = fourLessons(dayGan, dayBranch, jiangBranch, hourBranch);
  if (!fl) return null;
  const gi = G.indexOf(dayGan), zi = B.indexOf(dayBranch);
  const M = B.indexOf(jiangBranch), T = B.indexOf(hourBranch);
  const r = nineMen({
    tian: fl.tian,
    fourLessons: fl.lessons,
    dayGan,
    dayGanIdx: gi,
    dayZhiIdx: zi,
    M,
    T,
  });
  const 三传 = r.三传.map((i) => B[i]);
  return { fourLessons: fl, 三传, 发用: r.发用, 课体: r.课体 };
}

/**
 * 取用初传（九宗门）。
 * @returns {{chu:string, fa:string, ke:string, 课体:string}|null}
 */
export function takeInitial(dayGan, dayBranch, jiangBranch, hourBranch) {
  const c = liurenCoreChart(dayGan, dayBranch, jiangBranch, hourBranch);
  if (!c) return null;
  return { chu: c.三传[0], fa: c.发用, ke: c.三传[0], 课体: c.课体 };
}

/**
 * 三传（九宗门）。
 * @returns {{chu:string, zhong:string, mo:string, 发用:string, 课体:string}|null}
 */
export function threeTransmissions(dayGan, dayBranch, jiangBranch, hourBranch) {
  const c = liurenCoreChart(dayGan, dayBranch, jiangBranch, hourBranch);
  if (!c) return null;
  return { chu: c.三传[0], zhong: c.三传[1], mo: c.三传[2], 发用: c.发用, 课体: c.课体 };
}

/**
 * 课体判定：三传五行专旺（润下/炎上/曲直/从革/稼穑）+ 伏吟/返吟。
 * @param {{chu:string,zhong:string,mo:string}} t 三传
 * @returns {string[]} 课体标志列表
 */
export function keTi(t) {
  if (!t) return [];
  const seq = [t.chu, t.zhong, t.mo].map((z) => (z ? ZHI_WX_MAP[z] : null));
  const tags = [];
  if (seq[0] && seq.every((w) => w === seq[0])) {
    const name = { 水: '润下', 火: '炎上', 金: '从革', 土: '稼穑', 木: '曲直' }[seq[0]];
    if (name) tags.push(name);
  }
  if (t.chu === t.mo) tags.push('伏吟');
  const i0 = B.indexOf(t.chu);
  if (i0 >= 0 && B[(i0 + 6) % 12] === t.mo) tags.push('返吟');
  return tags;
}

export const liurenCore = { buildTian, fourLessons, liurenCoreChart, takeInitial, threeTransmissions, keTi };
