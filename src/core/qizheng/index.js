/**
 * src/core/qizheng/index.js —— 七政四余（二十八宿垣次 + 立命 + 四余吉凶 + 庙旺化曜 + 四余生克）（§26 反推）
 *
 * 规则 ID：02-qizheng-001（二十八宿五行/七政垣次映射）
 * 原句：《星命总括》「一太阳者午为正宫星为正垣……房日大也虚日土也昴日金也……五太阴者以未宫鬼度为太阴正垣……
 *       六木者尾室火度实寅亥之正……六土者虚牛为子丑正垣……六水者翼觜……火之正垣惟卯戌……金……亢为正垣」
 * 抽取：二十八宿各配五行（角木亢金氐土房日心月尾火箕水…），七政（日月木火土金水）各躔四宿；
 *   正垣宿依原文明列（星、鬼、尾、室、虚、牛、翼、觜、房、娄、亢），其余为偏垣。
 * 规则 ID：02-qizheng-002（立命垣次）
 * 原句：《星命总括》「若正月酉时四月午时十月子时立命在午在正垣亦谓日居日分升殿也」
 * 抽取：立命所在宿 → 该宿所属七政；宿为原文明列之正垣宿则「正垣」（升殿），否则「偏垣」。
 * 规则 ID：02-qizheng-003（四余吉凶）
 * 原句：《星命溯源》「四余不宜冲突，惟喜独行为佳」；《星命总括》「最喜金水孛月……会孛为太乙抱蟾皆为贵格」
 * 抽取：四余（岁=计都、罗睺、孛、气=彗）独行不冲为贵；计罗横截/孛独行为吉格；冲突为凶。
 * 规则 ID：02-qizheng-004（二十八宿分宫 / 七政旺宫 / 庙旺尅忌 / 喜宫怒宫）
 * 原句：《星学大成》定十二宫神二十八宿分野所属「角亢秤宫辰属郑　氐房心卯蝎宋游……翼轸双女楚巳头」；
 *       《星学大成》七政旺宫星度歌「日据白羊十九间月入金牛第三度土在天秤二十一火居磨蝎四与七
 *       水居女上三五中金占双鱼必当室不离七与十三前木经巨蟹初入鬼」；
 *       《星学大成》论庙旺尅忌歌「星辰本宫为庙堂生我之宫为乐乡我生之宫为旺度……星尅其宫名入制
 *       其星若忌号刑伤」；《星学大成》星曜喜宫歌「土丑罗寅火卯中金在辰宫计在巳……日月戌方云入庙」；
 *       《星学大成》星曜怒宫歌「火烧牛角水漂羊土埋双女……木打宝瓶……金骑人马」。
 * 抽取：二十八宿分属十二宫 28/28；七政旺宫 7/7（含宫度宿度）；庙旺尅忌按星五行与宫五行五类关系；
 *   庙宫 11 曜、乐乡 11 曜、怒宫 5 星照录原文。
 * 规则 ID：02-qizheng-005（十干化曜 / 变曜 / 禄勋）
 * 原句：《星学大成》论禄勲「禄者天元禄甲火乙孛丙属木丁是金星戊土求己是太阴庚是水辛炁壬计癸罗睺是也」；
 *       《星学大成》变曜歌诀「禄暗福耗防贵刑印囚权　火孛木金土月水炁计罗」；
 *       《乾元秘旨》变五行「甲火，乙孛，丙木，丁金，戊土，己月，庚水，辛气，壬计，癸罗」。
 * 抽取：十干化曜 10/10（两书同表）；变曜按年干起禄顺布十曜（甲贵月、乙福金示例对拍）；勋位 10/10。
 * 规则 ID：02-qizheng-006（四余生克：正五行 / 变五行）
 * 原句：《乾元秘旨》正五行「水生木，又生气……水克火，又克罗……木气蔽日，土计掩月」；
 *       《乾元秘旨》变五行「水生计，又生罗……月克罗，又克计；太阳至尊独不与」。
 * 抽取：正五行生 16 对、克 16 对（另有扶 4、蔽日 2、掩月 2）；变五行生 20 对、克 20 对；太阳不与。
 * 规则 ID：02-qizheng-007（乾元秘旨立命 / 三台 / 天官十神）
 * 原句：《乾元秘旨》「立命生时加太阳上顺数至卯是」；《乾元秘旨》三台「子年辰，丑年巳……亥年卯」；
 *       《乾元秘旨》天官「甲年生人，甲以辛为官，辛之化禄为气，气即天官……余仿此」。
 * 抽取：立命以太阳宫加生时顺数至卯（参证，与命宿垣次法并存）；三台十二支 12/12；天官十神按年干
 *   与十干化曜推演（甲年示例 10/10，余干仿此）。
 * 证据档：B（道藏/易藏七政四余垣次与吉凶条文皆明文；2026-12-31 第二十八辑据《星学大成》《乾元秘旨》
 *   补庙旺化曜与四余生克/立命/三台/天官，逐条对拍；逐度精算与命宫宿度仍需互参，维持 B 不夸大）
 */

/** 十二支序（子起） */
export const ZHI_ORDER = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

/** 二十八宿 → 五行（东方苍龙 / 南方朱雀 / 西方白虎 / 北方玄武，歌诀明文） */
export const XIU_WUXING = {
  // 东方苍龙（角亢氐房心尾箕）
  角: '木', 亢: '金', 氐: '土', 房: '日', 心: '月', 尾: '火', 箕: '水',
  // 南方朱雀（井鬼柳星张翼轸）：井木、鬼金、柳土、星日、张月、翼火、轸水
  井: '木', 鬼: '金', 柳: '土', 星: '日', 张: '月', 翼: '火', 轸: '水',
  // 西方白虎（奎娄胃昴毕觜参）
  奎: '木', 娄: '金', 胃: '土', 昴: '日', 毕: '月', 觜: '火', 参: '水',
  // 北方玄武（斗牛女虚危室壁）
  斗: '木', 牛: '金', 女: '土', 虚: '日', 危: '月', 室: '火', 壁: '水',
};

/** 七政（日/月/木火土金水）所躔四宿（《星命总括》「七政所躔各有四」） */
export const ZHENG_XUAN = {
  日: ['房', '虚', '昴', '星'],
  月: ['心', '危', '毕', '张'],
  木: ['角', '斗', '奎', '井'],
  火: ['尾', '室', '觜', '翼'],
  土: ['氐', '女', '胃', '柳'],
  金: ['亢', '牛', '娄', '鬼'],
  水: ['箕', '壁', '参', '轸'],
};

/**
 * 正垣宿（原文明列）：星(日·午宫正垣)、鬼(月·未宫鬼度)、尾/室(木·寅亥之正)、
 * 虚/牛(土·子丑正垣)、翼/觜(水·翼觜皆水正垣)、房/娄(火·卯戌二位)、亢(金·独有亢为正垣)。
 * 值 = 该宿所归七政（宿五行之外，原书以宫度立垣，故与 XIU_WUXING 可不同）。
 */
export const ZHENG_XIU = {
  星: '日', 鬼: '月', 尾: '木', 室: '木', 虚: '土', 牛: '土',
  翼: '水', 觜: '水', 房: '火', 娄: '火', 亢: '金',
};

/** 四余（岁计罗孛气）→ 别名 */
export const SIYU = { 计: '计都（岁）', 罗: '罗睺', 孛: '孛（彗）', 气: '彗（气）' };

/** 十二宫名（《星学大成》定十二宫神二十八宿分野所属所系宫名） */
export const GONG_NAMES = {
  戌: '白羊', 酉: '金牛', 申: '阴阳', 未: '巨蟹', 午: '狮子', 巳: '双女',
  辰: '天秤', 卯: '天蝎', 寅: '人马', 丑: '磨蝎', 子: '宝瓶', 亥: '双鱼',
};

/** 二十八宿 → 十二宫支（《星学大成》定十二宫神二十八宿分野所属，28/28） */
export const XIU_GONG = {
  // 角亢秤宫辰 / 氐房心卯蝎 / 尾箕人马寅 / 斗牛磨蝎丑 / 女虚危瓶子 / 室壁双鱼亥
  角: '辰', 亢: '辰', 氐: '卯', 房: '卯', 心: '卯', 尾: '寅', 箕: '寅',
  斗: '丑', 牛: '丑', 女: '子', 虚: '子', 危: '子', 室: '亥', 壁: '亥',
  // 奎娄白羊戌 / 胃昴毕酉金牛 / 觜参阴阳申 / 井鬼巨蟹未 / 柳星张狮子午 / 翼轸双女巳
  奎: '戌', 娄: '戌', 胃: '酉', 昴: '酉', 毕: '酉', 觜: '申', 参: '申',
  井: '未', 鬼: '未', 柳: '午', 星: '午', 张: '午', 翼: '巳', 轸: '巳',
};

/** 十二宫支五行（十二支本气，用于《星学大成》论庙旺尅忌歌宫五行） */
export const GONG_WUXING = {
  子: '水', 丑: '土', 寅: '木', 卯: '木', 辰: '土', 巳: '火',
  午: '火', 未: '土', 申: '金', 酉: '金', 戌: '土', 亥: '水',
};

/** 七政四余五行（日火、月水、木木、火火、土土、金金、水水、罗火、计土、孛水、气木） */
export const STAR_WUXING = {
  日: '火', 月: '水', 木: '木', 火: '火', 土: '土', 金: '金', 水: '水',
  罗: '火', 计: '土', 孛: '水', 气: '木',
};

const STAR_ALIAS = { 太阳: '日', 太阴: '月', 炁: '气', 羅: '罗', 計: '计', 孛: '孛' };
const normStar = (s) => STAR_ALIAS[s] || s;

const WX_SHENG = { 木: '火', 火: '土', 土: '金', 金: '水', 水: '木' };
const WX_KE = { 木: '土', 土: '水', 水: '火', 火: '金', 金: '木' };

/** 命宿 → 宫位与宫五行 */
export function gongOfXiu(xiu) {
  const g = XIU_GONG[xiu];
  if (!g) return null;
  return { gong: g, name: GONG_NAMES[g], wuxing: GONG_WUXING[g] };
}

/**
 * 七政旺宫星度（《星学大成》七政旺宫星度歌及注文，7/7）。
 * 注：底本注文第二句作「太阳躔胃宿六度是酉宫三度」，与歌首「月入金牛第三度」不合，
 * 当为「太阴」之讹；本表月旺从歌文作酉宫三度、胃宿六度，并如实注记底本讹字。
 */
export const WANG_GONG = {
  日: { 宫: '戌', 宫名: '白羊', 宫度: '十九', 宿: '娄', 宿度: '八' },
  月: { 宫: '酉', 宫名: '金牛', 宫度: '三', 宿: '胃', 宿度: '六' },
  土: { 宫: '辰', 宫名: '天秤', 宫度: '二十一', 宿: '亢', 宿度: '六' },
  火: { 宫: '丑', 宫名: '磨蝎', 宫度: '四与七', 宿: '斗', 宿度: '十八并二十一' },
  水: { 宫: '巳', 宫名: '双女', 宫度: '三与五', 宿: '翼', 宿度: '八并十' },
  金: { 宫: '亥', 宫名: '双鱼', 宫度: '七与十三', 宿: '室', 宿度: '七并十三' },
  木: { 宫: '未', 宫名: '巨蟹', 宫度: '初与十三', 宿: '鬼', 宿度: '初并十三' },
};

/** 庙宫（《星学大成》星曜喜宫歌「土丑罗寅火卯中金在辰宫计在巳水……午……孛未紫炁申……日月戌……木亥」） */
export const MIAO_GONG = {
  土: '丑', 罗: '寅', 火: '卯', 金: '辰', 计: '巳', 水: '午', 孛: '未',
  气: '申', 日: '戌', 月: '戌', 木: '亥',
};

/** 乐乡（《星学大成》星曜喜宫歌「土星子丑金辰酉未属太阴午太阳火星卯戌水巳申木星躔到亥兼寅罗午上计都子紫戌上孛逢辰」） */
export const LE_GONG = {
  土: ['子', '丑'], 金: ['辰', '酉'], 月: ['未'], 日: ['午'], 火: ['卯', '戌'],
  水: ['巳', '申'], 木: ['亥', '寅'], 罗: ['午'], 计: ['子'], 气: ['戌'], 孛: ['辰'],
};

/** 怒宫（《星学大成》星曜怒宫歌「火烧牛角水漂羊土埋双女……木打宝瓶……金骑人马」） */
export const NU_GONG = { 火: '酉', 水: '未', 土: '巳', 木: '子', 金: '寅' };

/** 七政旺宫 */
export function wangGongOf(star) {
  const s = normStar(star);
  return WANG_GONG[s] ? { star: s, ...WANG_GONG[s] } : null;
}

/**
 * 庙旺尅忌（《星学大成》论庙旺尅忌歌）：
 * 本宫为庙堂 / 生我之宫为乐乡 / 我生之宫为旺度 / 星尅其宫名入制 / 宫克其星号刑伤。
 */
export function miaoWangOf(star, gong) {
  const s = normStar(star);
  const wx = STAR_WUXING[s];
  const gwx = GONG_WUXING[gong];
  if (!wx || !gwx) return null;
  let relation; let label;
  if (wx === gwx) { relation = '庙'; label = '本宫为庙堂'; }
  else if (WX_SHENG[gwx] === wx) { relation = '乐'; label = '生我之宫为乐乡'; }
  else if (WX_SHENG[wx] === gwx) { relation = '旺'; label = '我生之宫为旺度'; }
  else if (WX_KE[wx] === gwx) { relation = '制'; label = '星克其宫名入制'; }
  else { relation = '刑伤'; label = '宫克其星号刑伤'; }
  return { star: s, gong, starWuxing: wx, gongWuxing: gwx, relation, label };
}

/** 十干化曜 / 天元禄（《星学大成》论禄勲与《乾元秘旨》变五行同表 10/10） */
export const HUA_YAO = {
  甲: '火', 乙: '孛', 丙: '木', 丁: '金', 戊: '土',
  己: '月', 庚: '水', 辛: '气', 壬: '计', 癸: '罗',
};

/** 变曜十名（《星学大成》变曜歌诀「禄暗福耗防贵刑印囚权」） */
export const BIAN_YAO_NAMES = ['禄', '暗', '福', '耗', '防', '贵', '刑', '印', '囚', '权'];

/** 年干变曜：以年干起禄，顺布十曜（甲贵月、乙福金示例对拍） */
export function bianYaoOf(gan) {
  const stems = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  const i = stems.indexOf(gan);
  if (i < 0) return null;
  const out = {};
  BIAN_YAO_NAMES.forEach((name, k) => {
    out[name] = HUA_YAO[stems[(i + k) % 10]];
  });
  return out;
}

/** 禄勋之勋位（《星学大成》论禄勲「甲在寅乙在卯丙戊在巳丁巳在午庚在申辛在酉壬在亥癸在子」） */
export const LU_XUN = {
  甲: '寅', 乙: '卯', 丙: '巳', 丁: '午', 戊: '巳',
  己: '午', 庚: '申', 辛: '酉', 壬: '亥', 癸: '子',
};
export function xunOf(gan) { return LU_XUN[gan] || null; }

/**
 * 十一曜生克（《乾元秘旨》正五行《乾元秘旨》变五行）。
 * 正五行生 16 对、克 16 对；另有扶 4（金扶月、金水孛扶日）、蔽日 2（木气蔽日）、掩月 2（土计掩月）。
 * 底本「土计生金」句读两可，本表按土、计皆生金录（计为土余），并记异读。
 * 变五行生 20 对、克 20 对；「太阳至尊独不与」故日无生克。
 */
export const SHENG_KE = {
  正五行: {
    生: {
      水: ['木', '气'], 火: ['土', '计'], 木: ['火', '罗'], 金: ['水', '孛'],
      罗: ['计', '土'], 气: ['罗', '火'], 孛: ['气', '木'], 土: ['金'], 计: ['金'],
      日: [], 月: [],
    },
    克: {
      水: ['火', '罗'], 木: ['土', '计'], 金: ['木', '气'], 土: ['水', '孛'],
      计: ['孛', '水'], 气: ['计', '土'], 孛: ['罗', '火'], 火: ['金'], 罗: ['金'],
      日: [], 月: [],
    },
    扶: { 日: ['金', '水', '孛'], 月: ['金'] },
    蔽日: ['木', '气'],
    掩月: ['土', '计'],
  },
  变五行: {
    生: {
      水: ['计', '罗'], 火: ['木', '金'], 木: ['土', '月'], 金: ['月', '土'],
      土: ['水', '气'], 计: ['火', '孛'], 罗: ['孛', '火'], 气: ['罗', '计'],
      孛: ['金', '木'], 月: ['气', '水'], 日: [],
    },
    克: {
      水: ['火', '孛'], 火: ['土', '月'], 木: ['水', '气'], 金: ['气', '水'],
      土: ['计', '罗'], 计: ['木', '金'], 罗: ['金', '木'], 气: ['孛', '火'],
      孛: ['月', '土'], 月: ['罗', '计'], 日: [],
    },
    扶: {}, 蔽日: [], 掩月: [],
  },
};

/** 某曜在某生克体系下的生、克、被生、被克、扶、蔽日、掩月 */
export function shengKeOf(star, mode = '正五行') {
  const s = normStar(star);
  const table = SHENG_KE[mode];
  if (!table || !(s in table.生)) return null;
  const 被生 = Object.keys(table.生).filter((k) => table.生[k].includes(s));
  const 被克 = Object.keys(table.克).filter((k) => table.克[k].includes(s));
  return {
    star: s, mode,
    生: table.生[s], 克: table.克[s], 被生, 被克,
    扶: (table.扶 && table.扶[s]) || [],
    蔽日: (table.蔽日 || []).includes(s),
    掩月: (table.掩月 || []).includes(s),
  };
}

/** 两曜生克关系：生 / 克 / 被生 / 被克 / 无 */
export function shengKeBetween(a, b, mode = '正五行') {
  const A = normStar(a), B = normStar(b);
  const table = SHENG_KE[mode];
  if (!table || !(A in table.生) || !(B in table.生)) return null;
  if (table.生[A].includes(B)) return '生';
  if (table.克[A].includes(B)) return '克';
  if (table.生[B].includes(A)) return '被生';
  if (table.克[B].includes(A)) return '被克';
  return '无';
}

/** 三台（《乾元秘旨》三台年支查支，12/12） */
export const SANTAI = {
  子: '辰', 丑: '巳', 寅: '午', 卯: '未', 辰: '申', 巳: '酉',
  午: '戌', 未: '亥', 申: '子', 酉: '丑', 戌: '寅', 亥: '卯',
};
export function santaiOf(yearZhi) { return SANTAI[yearZhi] || null; }

const GAN_YIN_YANG = { 甲: 1, 乙: 0, 丙: 1, 丁: 0, 戊: 1, 己: 0, 庚: 1, 辛: 0, 壬: 1, 癸: 0 };
const GAN_WUXING = { 甲: '木', 乙: '木', 丙: '火', 丁: '火', 戊: '土', 己: '土', 庚: '金', 辛: '金', 壬: '水', 癸: '水' };

/**
 * 天官十神（《乾元秘旨》天官）：以年干为元禄，十干按十神关系取化曜。
 * 原文只举甲年一例（辛官→气即天官、庚煞→水、丁伤→金、丙食→木、己正财→月、戊偏财→土、
 * 壬偏印→计、癸正印→罗、乙劫财→孛、甲元禄→火），并云「余仿此」；本函数按十神通例推齐十干。
 */
export function tianGuanOf(gan) {
  if (!(gan in GAN_WUXING)) return null;
  const baseWx = GAN_WUXING[gan];
  const baseYy = GAN_YIN_YANG[gan];
  const out = {};
  for (const t of Object.keys(GAN_WUXING)) {
    const tw = GAN_WUXING[t];
    const same = GAN_YIN_YANG[t] === baseYy;
    let name;
    if (t === gan) name = '元禄';
    else if (tw === baseWx) name = '劫财';
    else if (WX_SHENG[baseWx] === tw) name = same ? '食神' : '伤官';
    else if (WX_KE[baseWx] === tw) name = same ? '偏财' : '正财';
    else if (WX_KE[tw] === baseWx) name = same ? '七煞' : '天官';
    else name = same ? '偏印' : '正印';
    out[name] = { 干: t, 星: HUA_YAO[t] };
  }
  return out;
}

/** 太阳黄经 → 十二宫（0° 白羊戌、30° 金牛酉……每宫 30° 逆布十二支） */
export function sunGongOfLon(lon) {
  const l = ((Number(lon) % 360) + 360) % 360;
  const gongs = ['戌', '酉', '申', '未', '午', '巳', '辰', '卯', '寅', '丑', '子', '亥'];
  const gong = gongs[Math.floor(l / 30) % 12];
  return { gong, name: GONG_NAMES[gong], lon: l };
}

/**
 * 乾元秘旨立命：「生时加太阳上顺数至卯是」。
 * 把生时支加在太阳所在宫，顺数十二支至卯，卯所落之宫即命宫（参证法，与命宿垣次并存不合并）。
 */
export function liMingGongBySunHour(sunGong, hourZhi) {
  const si = ZHI_ORDER.indexOf(sunGong);
  const hi = ZHI_ORDER.indexOf(hourZhi);
  if (si < 0 || hi < 0) return null;
  const offset = (ZHI_ORDER.indexOf('卯') - hi + 12) % 12;
  const mingGong = ZHI_ORDER[(si + offset) % 12];
  return { sunGong, hourZhi, offset, mingGong, mingGongName: GONG_NAMES[mingGong] };
}

/**
 * 立命垣次：命度宿 → 所属七政 + 正垣/偏垣。
 * @param {string} xiu 命度所在宿（二十八宿之一）
 * @returns {{xuan:string, wuxing:string, zheng:string, yuan:'正垣'|'偏垣'}}
 */
export function liMingYuan(xiu) {
  const wx = XIU_WUXING[xiu];
  if (!wx) return null;
  const zhengXuan = ZHENG_XIU[xiu];
  return {
    xuan: xiu,
    wuxing: wx,
    zheng: zhengXuan || wx,
    yuan: zhengXuan ? '正垣' : '偏垣',
  };
}

/**
 * 四余吉凶：四余独行/冲突。
 * @param {string[]} stars 同宫之星曜列表（可含 计/罗/孛/气 + 七政）
 * @returns {{solo:string[], conflict:boolean, verdict:string}}
 */
export function siyuJiXiong(stars) {
  const sy = stars.filter((s) => SIYU[s]);
  const solo = sy.length === 1 ? [sy[0]] : [];
  // 冲突：计罗同度（罗计横截）或 孛与主星同宫（奴犯主）
  const hasJi = stars.includes('计'), hasLuo = stars.includes('罗');
  const conflict = (hasJi && hasLuo) || (sy.length >= 2);
  const verdict = conflict ? '四余冲突（罗计横截/孛犯主），主凶' : (solo.length ? `四余${solo[0]}独行，主贵` : '四余无躔，平断');
  return { solo, conflict, verdict };
}

export const qizheng = {
  ZHI_ORDER, XIU_WUXING, ZHENG_XUAN, ZHENG_XIU, SIYU, GONG_NAMES, XIU_GONG, GONG_WUXING,
  STAR_WUXING, WANG_GONG, MIAO_GONG, LE_GONG, NU_GONG, HUA_YAO, BIAN_YAO_NAMES, LU_XUN,
  SHENG_KE, SANTAI, gongOfXiu, wangGongOf, miaoWangOf, bianYaoOf, xunOf, shengKeOf,
  shengKeBetween, santaiOf, tianGuanOf, sunGongOfLon, liMingGongBySunHour, liMingYuan, siyuJiXiong,
};
