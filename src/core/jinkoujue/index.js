/**
 * src/core/jinkoujue/index.js —— 六壬神课金口诀（四位 + 天乙贵神起例 + 五子元遁 + 四课生克 + 神将类象）（§26 反推）
 *
 * 规则 ID：08-jinkou-001（四位）
 * 原句：《六壬神课金口诀》「凡课有四位：一地分、二月将、三贵神、四人元。一地分是问课人所立之方……
 *   二月将是正月登明从亥逆周十二位……三贵神是天乙贵神，照甲戊庚日牛羊之例，取昼夜以行顺逆。
 *   四人元是五子元遁，甲己还生甲也。丙辛生戊子，于子上数至申亦得丙」
 * 抽取：地分（占方/时支）+ 月将（亥起正月逆周十二）+ 贵神（天乙起例昼夜顺逆，数至地分）+
 *   人元（五子元遁，从日干起子时数至地分所得之干）。
 * 规则 ID：08-jinkou-002（天乙贵神起例）
 * 原句：《六壬神课金口诀》贵神治旦暮「甲戊庚日旦治大吉，暮治小吉；乙己日旦治神后，暮治传送；
 *   丙丁日旦治登明，暮治从魁；六辛日旦治胜光，暮治功曹；壬癸日旦治太乙，暮治太冲」
 *   又贵神起例「甲戊庚牛（日顺行）羊（夜逆行），乙己鼠（日顺行）猴（夜逆行）乡，
 *   丙丁猪（日顺行）鸡（夜逆行）位，壬癸蛇（日逆行）兔（夜顺行）藏，六辛逢马（日逆行）虎（夜顺行）」
 * 抽取：日干 + 昼夜 → 贵人地支；贵人临亥子丑寅卯辰顺行、临巳午未申酉戌逆行，
 *   自贵人起按「贵螣朱六勾青，空白常玄阴后」数至地分，即得贵神名。
 * 规则 ID：08-jinkou-003（五子元遁）
 * 原句：《六壬神课金口诀》五子元遁起例「甲己还生甲，乙庚丙作初，丙辛生戊子，丁壬庚子居，戊癸是壬子，时元从子推」
 * 抽取：日干 → 子时天干（甲己起甲、乙庚起丙、丙辛起戊、丁壬起庚、戊癸起壬），顺数至地分即人元。
 * 规则 ID：08-jinkou-004（四课生克 / 神将类象）
 * 原句：《六壬神课金口诀》神将所属图 + 十干生克所主 + 神将同用所主。
 * 抽取：四课上下神生克定吉凶；十二贵神（贵蛇朱六勾青空白常玄阴后）类象配六亲。
 * 证据档：A（金口诀明文，照文可实现）
 *
 * 口径说明（2026-12 完善）：
 *   · 贵神起例按底本贵神治旦暮逐干校正（乙己昼子夜申、壬癸昼巳夜卯）；
 *   · 昼夜以卯至申为昼、酉至寅为夜（与六壬「日出卯、月生酉」同界），不再用巳至酉近似；
 *   · 贵人顺逆按贵人临宫定（亥至辰顺、巳至戌逆），与底本各干「日顺/夜逆」注文逐条相符；
 *   · 五子元遁改「戊癸是壬子」（旧表误作甲子）；
 *   · 人元改由日干遁至地分（旧代码误取时支）；贵神改由贵人顺逆数至地分（旧代码直接取贵人所临支）。
 */
import { STEMS, BRANCHES } from '../common/constants.js';
const B = BRANCHES.map((x) => x.z);

/** 天乙贵神起例（《六壬神课金口诀》贵神治旦暮逐干明文） */
export const GUI_SHEN = {
  甲: { 昼: '丑', 夜: '未' }, 戊: { 昼: '丑', 夜: '未' }, 庚: { 昼: '丑', 夜: '未' },
  乙: { 昼: '子', 夜: '申' }, 己: { 昼: '子', 夜: '申' },
  丙: { 昼: '亥', 夜: '酉' }, 丁: { 昼: '亥', 夜: '酉' },
  壬: { 昼: '巳', 夜: '卯' }, 癸: { 昼: '巳', 夜: '卯' },
  辛: { 昼: '午', 夜: '寅' },
};

/** 十二贵神序（底本诀：「贵螣朱六勾青，空白常玄阴后」） */
export const GUI_REN_ORDER = ['贵人', '螣蛇', '朱雀', '六合', '勾陈', '青龙', '天空', '白虎', '太常', '玄武', '太阴', '天后'];

/** 昼夜界：卯至申为昼、酉至寅为夜（日出卯、月生酉） */
export function isDayHour(hourIdx) {
  const h = ((hourIdx % 12) + 12) % 12;
  return h >= 3 && h <= 8;
}

/**
 * 天乙贵神：日干 + 昼夜 → 贵人所在支 + 顺逆。
 * 贵人临亥子丑寅卯辰（支序 11,0,1,2,3,4）顺行；临巳午未申酉戌（5..10）逆行。
 * @param {string} dayGan 日干
 * @param {number} hourIdx 时支序（0=子）
 * @returns {{day:'昼'|'夜', gui:string, dir:1|-1}|null}
 */
export function guiShenOf(dayGan, hourIdx) {
  const g = GUI_SHEN[dayGan];
  if (!g) return null;
  const day = isDayHour(hourIdx) ? '昼' : '夜';
  const gui = g[day];
  const gi = B.indexOf(gui);
  const dir = gi === 11 || gi <= 4 ? 1 : -1; // 亥子丑寅卯辰顺，巳午未申酉戌逆
  return { day, gui, dir };
}

/**
 * 贵神落位：自贵人起按顺逆数至地分，得贵神名。
 * @param {string} dayGan 日干
 * @param {number} hourIdx 时支序（0=子）
 * @param {string} diFen 地分（支）
 * @returns {{name:string, zhi:string, day:string, gui:string, dir:number, steps:number}|null}
 */
export function guiShenAt(dayGan, hourIdx, diFen) {
  const gs = guiShenOf(dayGan, hourIdx);
  const di = B.indexOf(diFen);
  if (!gs || di < 0) return null;
  const gi = B.indexOf(gs.gui);
  const steps = gs.dir > 0 ? ((di - gi) % 12 + 12) % 12 : ((gi - di) % 12 + 12) % 12;
  return { name: GUI_REN_ORDER[steps], zhi: diFen, day: gs.day, gui: gs.gui, dir: gs.dir, steps };
}

/** 五子元遁（日干 → 起子时的天干）：甲己还生甲、乙庚丙作初、丙辛生戊子、丁壬庚子居、戊癸是壬子 */
export const WUZI_DUN = { 甲: '甲', 己: '甲', 乙: '丙', 庚: '丙', 丙: '戊', 辛: '戊', 丁: '庚', 壬: '庚', 戊: '壬', 癸: '壬' };
/** 元遁起子时干：日干 → 子时天干 */
export function yuziOf(dayGan) {
  return WUZI_DUN[dayGan] || null;
}
/** 由日干 + 时支序推该时干支（五子元遁） */
export function hourGanZhi(dayGan, hourIdx) {
  const 子Gan = yuziOf(dayGan);
  if (!子Gan) return null;
  const gi = STEMS.findIndex((s) => s.z === 子Gan);
  const t = ((hourIdx % 12) + 12) % 12;
  const hg = STEMS[((gi + t) % 10 + 10) % 10].z;
  const hz = B[t];
  return { gan: hg, zhi: hz };
}
/** 人元：五子元遁自日干起子时，数至地分所得之干 */
export function renYuanOf(dayGan, diFen) {
  const di = B.indexOf(diFen);
  if (di < 0) return null;
  const hgz = hourGanZhi(dayGan, di);
  return hgz ? hgz.gan : null;
}

/** 月将：亥起正月逆周十二（正月登明亥、二月神后戌…） */
export const YUEJIANG = { 1: '亥', 2: '戌', 3: '酉', 4: '申', 5: '未', 6: '午', 7: '巳', 8: '辰', 9: '卯', 10: '寅', 11: '丑', 12: '子' };

/**
 * 四位齐排。
 * @param {string} dayGan 日干
 * @param {number} month 月份（1-12）
 * @param {number} hourIdx 时支序（0=子）
 * @param {string} diFen 地分（占方/所坐，取支）
 * @returns {{diFen:string, yueJiang:string, guiShen:string, guiShenZhi:string, renYuan:string, hourGanZhi:string, day:string, gui:string, dir:number}}
 */
export function fourPositions(dayGan, month, hourIdx, diFen) {
  const yj = YUEJIANG[month] || null;
  const gs = guiShenAt(dayGan, hourIdx, diFen);
  const hgz = hourGanZhi(dayGan, hourIdx);
  const ry = renYuanOf(dayGan, diFen);
  return {
    diFen,
    yueJiang: yj,
    guiShen: gs ? gs.name : null,
    guiShenZhi: gs ? gs.zhi : null,
    renYuan: ry,
    hourGanZhi: hgz ? hgz.gan + hgz.zhi : null,
    day: gs ? gs.day : null,
    gui: gs ? gs.gui : null,
    dir: gs ? gs.dir : 0,
  };
}

/** 十二贵神类象 + 六亲配 */
export const TIANJIANG = {
  贵人: { 类象: '尊贵、父母、文书', 六亲: '印' },
  螣蛇: { 类象: '惊恐、虚惊、怪异', 六亲: '官鬼' },
  朱雀: { 类象: '口舌、文书、消息', 六亲: '官' },
  六合: { 类象: '和合、财帛、婚姻', 六亲: '财' },
  勾陈: { 类象: '田宅、迟滞、刑讼', 六亲: '田宅' },
  青龙: { 类象: '喜庆、财帛、吉庆', 六亲: '兄弟' },
  天空: { 类象: '虚诈、落空、僧道', 六亲: '劫' },
  白虎: { 类象: '丧服、凶险、兵革', 六亲: '官鬼' },
  太常: { 类象: '财帛、酒食、俸禄', 六亲: '财' },
  玄武: { 类象: '盗失、暧昧、淫邪', 六亲: '官鬼' },
  太阴: { 类象: '阴私、暗昧、妇女', 六亲: '妻财' },
  天后: { 类象: '妇女、阴私、恩泽', 六亲: '妻财' },
};

/** 四课上下神生克 */
const SHENG = { 木: '火', 火: '土', 土: '金', 金: '水', 水: '木' };
const KE = { 木: '土', 火: '金', 土: '水', 金: '木', 水: '火' };
export function keShengRel(upWx, downWx) {
  if (upWx === downWx) return '比和';
  if (SHENG[upWx] === downWx) return '上生下（我生，泄）';
  if (SHENG[downWx] === upWx) return '下生上（生我，得助）';
  if (KE[upWx] === downWx) return '上克下（我克，制）';
  if (KE[downWx] === upWx) return '下克上（克我，受制）';
  return '—';
}

export const jinkoujue = {
  GUI_SHEN, GUI_REN_ORDER, isDayHour, guiShenOf, guiShenAt,
  WUZI_DUN, yuziOf, hourGanZhi, renYuanOf, YUEJIANG, fourPositions, TIANJIANG, keShengRel,
};
