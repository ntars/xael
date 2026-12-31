/**
 * src/core/features/registry.js —— 功能注册表（单一真源）
 * 本文件只做文本装配，不含算法规则表（规则的文献出处见对应内核模块文件头）。
 * 各功能的规则依据见 registry 内 note 字段与其内核模块文件头；本层不引入任何新口径。
 *
 * 大白话：全部 107 项功能的「名称 → 触发词 → 出料函数」清单都在这里。
 *   · 触发词：搜索框里出现哪个词就调哪项功能，最长词优先、多命中并列；
 *   · 需要生辰的功能（needsBirth）缺生辰时由 analyzer 拦下，不拿「此刻」顶替；
 *   · 出料函数统一从 features/render/ 取，内核只出结构化盘面。
 * 触发词表与功能介绍页逐字同源。
 */

import { TEXT_PACK } from './render/index.js';

/** 全套排盘的 7 类分组（结果页分组标题） */
export const GROUPS = ['万年历黄历', '八字命理', '紫微斗数', '六爻占卜', '奇门遁甲', '梅花易数', '风水堪舆'];

/** 板块名（介绍页「功能清单」） */
export const BANK_NAME = '功能清单';
export const BANK_DESC = '按搜索框触发词可直接调用的条目，逐项写明算法如何实现。';

/**
 * 22 项功能注册。
 * 字段：key 唯一键 / 名 全称 / 短名 结果页标签用 / 板块 / 触发词 / 说明（介绍页简介）/ needsBirth
 */
export const FEATURES = [
  {
    key: 'four-pillars', name: '八字完整排盘', shortName: '排八字', handler: 'four-pillars', needsBirth: true,
    triggers: ['排八字', '生辰八字', '八字排盘', '八字', '四柱'],
    note: '以立春交节时刻换年、节气换月、子初换日，排出年月日时四柱与藏干、十神、纳音、旬空、十二长生、五行分布与旺衰',
    source: '《渊海子平·论大运》《三命通会·论人元司事/论年月日时》《滴天髓·衰旺》',
  },
  {
    key: 'purple-star', name: '紫微斗数', shortName: '排紫微', handler: 'purple-star', needsBirth: true,
    triggers: ['排紫微斗数', '紫微斗数', '排紫微', '紫微命盘', '紫微'],
    note: '农历五虎遁起宫干、纳音定五行局、紫微星按局数与日数定位，十四主星与辅星依口诀入宫，另出大限与生年四化',
    source: '《紫微斗數全書》三卷本·诸星问答论（断语直录 168 格）；安星诀见同书卷二（原为口诀缺载，三卷本入库后补直证）',
  },
  {
    key: 'mystic-gates-hour', name: '时家转盘拆补', shortName: '排奇门', handler: 'mystic-gates-hour', needsBirth: true,
    triggers: ['排奇门遁甲', '时家奇门', '排奇门', '奇门遁甲', '奇门'],
    note: '按节气与符头定阴阳遁与局数，地盘布六仪三奇、值符随时干落宫、值使按时支转宫，九星八门八神三层并行',
    source: '《奇门遁甲统宗·定三元法》《奇门宝鉴·释符头/释直符直使》',
  },
  {
    key: 'six-lines', name: '六爻纳甲', shortName: '排六爻', handler: 'six-lines', needsBirth: true,
    triggers: ['排六爻卦', '六爻纳甲', '排六爻', '六爻'],
    note: '京房纳甲取干支、八宫卦定世应、宫五行配六亲，日月建定旬空月破，动爻出变卦；碎金赋制化、禄马贵人天喜星煞、定间爻、月破三态；分门断法按《黄金策》十门原文逐句落地',
    source: '《卜筮正宗·纳甲装卦歌/安世应诀（见六亲歌）/碎金赋/禄马羊刃歌/贵人歌诀/定间爻歌》《增删卜易·用神章第八/飞伏神章第二十八/月破章第二十七/两现章第三十二/星煞章第三十三》《黄金策·总断千金赋/求财/词讼/疾病/出行/求名/婚姻/家宅/失脱/行人/产育》',
  },
  {
    key: 'plum-blossom', name: '梅花易数', shortName: '排梅花', handler: 'plum-blossom', needsBirth: true,
    triggers: ['排梅花易数', '梅花易数', '排梅花', '梅花'],
    note: '先天八卦数时间起卦、总数除六定动爻、二三四与三四五取互卦、体用生克判吉凶；后天起卦并出《周易》卦辞、大象与动爻爻辞',
    source: '《梅花易数·年月日时起例/体用总诀》《梅花易数·占法》《周易》',
  },
  {
    key: 'flying-stars', name: '九宫飞星', shortName: '排飞星', handler: 'flying-stars',
    triggers: ['排玄空飞星', '九宫飞星', '玄空飞星', '排飞星', '飞星'],
    note: '三元九运定当运星，年紫白入中逆推、月紫白按节气月、日紫白以节气后甲子日起星、时紫白分三组顺逆飞',
    source: '《钦定协纪辨方书·卷十四·三元紫白》《御定星历考原·三元月九星》（年/月紫白有直证；日/时紫白为近世整理，已标）',
  },
  {
    key: 'eight-mansions', name: '八宅命卦', shortName: '查命卦', handler: 'eight-mansions',
    triggers: ['查八宅命卦', '八宅明镜', '查命卦', '八宅'],
    note: '按出生年与性别推命卦，定东西四命，大游年自伏位排生气、天医、延年、伏位四吉与四凶方',
    source: '《钦定协纪辨方书·卷二·大游年变卦》《钦定协纪辨方书·卷三十四·男女九宫》引库外《三元经》',
  },
  {
    key: 'luck-cycles', name: '八字运程', shortName: '排运程', handler: 'luck-cycles', needsBirth: true,
    triggers: ['排八字运程', '排大运', '排运程', '大运', '运程'],
    note: '起运以出生日到节气交节时刻折算，阳男阴女顺行、阴男阳女逆行，一位十年；另附小运（两法并列）与流年太岁（岁伤日干/日犯岁君、真太岁、征太岁、岁运并临）',
    source: '《渊海子平·论大运》《三命通会·论大运》《三命通会·论小运》《三命通会·论太岁》',
  },
  {
    key: 'chart-patterns', name: '格局喜用', shortName: '解格局', handler: 'chart-patterns', needsBirth: true,
    triggers: ['解八字格局', '格局喜用', '解格局', '看格局'],
    note: '以月令本气与透干定格局，按《滴天髓》三要素定身强弱，再依《子平真诠》取扶抑用神与喜忌',
    source: '《子平真诠·论用神》《滴天髓·形象（独象）/顺逆/衰旺》《穷通宝鉴》（调候）',
  },
  {
    key: 'symbolic-stars', name: '神煞全表', shortName: '查神煞', handler: 'symbolic-stars', needsBirth: true,
    triggers: ['查八字神煞', '八字神煞', '查神煞', '神煞'],
    note: '以年支、日干、月支三路取天乙贵人、驿马、华盖、桃花、羊刃等神煞的落柱与取法',
    source: '《三命通会·论天乙贵人/论阳刃/论太极贵》',
  },
  {
    key: 'transformations', name: '紫微四化流运', shortName: '解四化', handler: 'transformations', needsBirth: true,
    triggers: ['解紫微四化', '紫微四化', '解四化', '四化'],
    note: '依生年天干起禄权科忌四化，标出四化所落宫位，附大限流转',
    source: '《紫微斗數全書》三卷本（安星诸诀与安禄权科忌四星变化诀原书直证；壬科天府/左辅异说已标）',
  },
  {
    key: 'mystic-gates-day', name: '日家奇门', shortName: '排日家', handler: 'mystic-gates-day', needsBirth: true,
    triggers: ['排日家奇门', '日家奇门', '排日家', '日家'],
    note: '以日为单元，二至前最近的甲子日起算，六十日进一元、一百八十日走完三元，阳遁 1/7/4 局、阴遁 9/3/6 局，值符随日干落宫、值使按日干旬内位次数九宫',
    source: '《奇门遁甲统宗·定三元法》《奇门宝鉴·释直符直使》',
  },
  {
    key: 'mystic-gates-quarter', name: '刻家奇门', shortName: '排刻家', handler: 'mystic-gates-quarter', needsBirth: true,
    triggers: ['排刻家奇门', '刻家奇门', '排刻家', '刻家'],
    note: '一时辰十刻、每刻十二分钟；刻局由时家局逐刻递推（阳顺阴逆），刻柱由时干起五子遁，旬首仪在地盘之宫定刻家值符值使',
    source: '《奇门宝鉴·释直符直使》（刻家原书无专篇，取近世整理，已标待考）',
  },
  {
    key: 'mystic-gates-mirror', name: '宝鉴日奇', shortName: '排宝鉴日奇', handler: 'mystic-gates-mirror', needsBirth: true,
    triggers: ['排宝鉴日奇', '宝鉴日奇', '日奇门'],
    note: '依《奇门遁甲统宗·附日奇门起例》：日支定局数，九星自甲子日天蓬起艮八每日顺移一宫，八门自甲子日休门在坎一每三日顺转一宫；原文未给八神/天盘/值符值使，故不输出',
    source: '《奇门遁甲统宗·附日奇门起例》',
  },
  {
    key: 'mystic-gates-year-month', name: '年家月家', shortName: '排年家月家', handler: 'mystic-gates-year-month', needsBirth: true,
    triggers: ['排年家月家', '年家月家', '年家奇门', '月家奇门', '排年家', '排月家'],
    note: '年家三元一百八十年一周（上元甲子 1864、中元 1924、下元 1984），月家按月柱六十甲子序分三元；两家的三元局数一律取 1/4/7 且一律阴遁，值符随干、值使随支、八神逆排',
    source: '《奇门遁甲统宗·附年奇门起例/附月奇门起例》',
  },
  {
    key: 'mystic-gates-flying', name: '飞盘奇门', shortName: '排飞盘', handler: 'mystic-gates-flying', needsBirth: true,
    triggers: ['排飞盘奇门', '飞盘奇门', '排飞盘', '飞盘'],
    note: '九宫飞泊、中宫不寄宫、天禽单列，与转盘派并列对照',
    source: '《奇门宝鉴》（飞盘原书无专篇，取近世整理；四柱定局部分依《统宗·定三元法》）',
  },
  {
    key: 'mystic-gates-patterns', name: '奇门格局库', shortName: '解奇门格局', handler: 'mystic-gates-patterns', needsBirth: true,
    triggers: ['解奇门格局', '奇门格局', '十干克应'],
    note: '以十干克应与经典口诀检出盘中实际出现的格局，逐项给宫位、门星与口诀释义',
    source: '《奇门宝鉴·释奇墓奇制与日时干墓同凶/释迫/释三奇得使/释三奇游六仪/释天辅时与五合时同吉异理/释玉女守门》《遁甲演义·三诈五假》（三诈五假原文直证）',
  },
  {
    key: 'six-ren', name: '大六壬', shortName: '排六壬', handler: 'six-ren', needsBirth: true,
    triggers: ['排大六壬', '大六壬', '排六壬', '六壬'],
    note: '月将加占时布天地盘、日干寄宫起四课，按贼克、比用、涉害、遥克、昴星、别责、八专、伏吟、返吟九门发用；另按课经判三光、轩盖、铸印、斩关、闭口等 18 杂课，并按十二将释列天将喜畏',
    source: '《六壬大全·卷一起例/观月经》《六壬大全·课经集》（卷七至卷十，一至四）',
  },
  {
    key: 'six-ren-bifa', name: '毕法赋', shortName: '解毕法', handler: 'six-ren-bifa', needsBirth: true,
    triggers: ['解毕法赋', '毕法赋', '解毕法', '毕法'],
    note: '按《毕法赋》可程序化条目对三传四课逐条判定，只出命中项，其余如实标注',
    source: '《六壬大全·卷十一（毕法赋上）/卷十二（毕法赋下）》《六壬大全·卷一·十二将释》',
  },
  {
    key: 'six-lines-strength', name: '六爻旺衰进阶', shortName: '解六爻旺衰', handler: 'six-lines-strength', needsBirth: true,
    triggers: ['解六爻旺衰', '六爻旺衰', '旺衰'],
    note: '按月建日建的生扶克泄定性分层，逐爻列出月/日关系、空破与变爻吉凶',
    source: '《增删卜易·生旺墓绝章/动散章/暗动章/独发章》《黄金策·总断》',
  },
  {
    key: 'almanac', name: '每日黄历', shortName: '查黄历', handler: 'almanac',
    // 触发词覆盖口语问法：「今天/明天宜忌」「黄道吉日」「建除值日」都要能进黄历，
    // 否则用户按日常说法问一句就只得到「请输入生辰」，体验很差。最长词优先匹配。
    triggers: [
      '查今日黄历', '今日宜忌', '今日黄历', '今天宜忌', '今天黄历', '明天宜忌',
      '明日宜忌', '明天黄历', '黄道吉日', '建除值日', '查黄历', '宜忌', '黄历',
    ],
    note: '建除十二值日、黄黑道十二天神、二十八宿、喜财福贵方位、彭祖百忌、胎神冲煞；宜忌与吉凶神煞取库外《玉匣记》系通书逐日条目，另按《协纪辨方书》历例复算 43 神并列校验',
    source: '《钦定协纪辨方书·卷四至卷六·义例/卷七·义例五·黄道黑道》引库外《神枢经》/卷二十九·用事（宜忌按神推，表例附 79 组直证）',
  },
  {
    key: 'lunisolar-convert', name: '万年历日期换算', shortName: '查农历', handler: 'lunisolar-convert',
    triggers: ['查万年历', '查农历', '万年历', '农历'],
    note: '公历农历互转、年月日时四柱、节气交节时刻与生肖，年界以立春交节为准',
    source: '库外《时宪历》定朔定气之法；节气用 VSOP87（Meeus 库外《Astronomical Algorithms》）',
  },
  // —— 独立术数模块（§26 反推落地，各有内核 index.js + 文本出料）——
  {
    key: 'taixuan', name: '太玄三方九州立数', shortName: '立太玄数', handler: 'taixuan',
    triggers: ['太玄', '太玄经', '方州部家', '三方九州'],
    note: '方州部家三位三进制 81 首、每首九次 729 辞，定位辞号与玄九六',
    source: '《太玄经》「方州部家，三位疏成，曰陈其九九，以为数生……八十一首」',
  },
  {
    key: 'astrology-cn', name: '七政周天周期', shortName: '查周天', handler: 'astrology-cn',
    triggers: ['周天', '七政', '岁差', '星历'],
    note: '五星周天周期（月/日金水/火/木/土）、经星岁差 51 秒/年、日度月相、十二辰禽象',
    source: '《御定星历考原》「月一月而一周天，木十二岁土二十八岁而一周天，经星每年东行五十一秒是为岁差」',
  },
  {
    key: 'fengshui', name: '八宅命卦游年', shortName: '查八宅', handler: 'fengshui', needsBirth: true,
    triggers: ['八宅', '命卦', '东西四宅', '游年'],
    note: '命卦纳甲归东西四、坐卦游年八星（生克比和判）、命宅相配、后天九宫布八方',
    source: '《钦定协纪辨方书》「二老相配为西四宅、二少相配为东四宅，东西各自相配为吉、交错相配为凶」',
  },
  {
    key: 'jianchu', name: '建除十二值日神', shortName: '查建除', handler: 'jianchu',
    triggers: ['建除', '值日神', '建满平收', '黄黑道', '三煞'],
    note: '建除十二神月支起建、黄黑道、同位异名丛辰、月破四离四绝杨公忌三煞',
    source: '《钦定协纪辨方书》「其法从月建上起建……建破平收黑、除危定执黄、成开皆可用、闭破不相当」',
  },
  {
    key: 'jinkoujue', name: '金口诀四位起式', shortName: '排金口', handler: 'jinkoujue',
    triggers: ['金口诀', '刘伯温', '天乙贵神', '五子元遁'],
    note: '四位（地分/月将/贵神/人元）、天乙贵神牛羊例昼夜、五子元遁、四课生克、天将类象',
    source: '《六壬神课金口诀》「凡课有四位……三贵神是天乙贵神，照甲戊庚日牛羊之例……四人元是五子元遁」',
  },
  {
    key: 'dreams', name: '梦占四法梦象', shortName: '解梦占', handler: 'dreams',
    triggers: ['解梦', '梦占', '周公解梦', '做梦', '梦见'],
    note: '梦占四法（意断/物象/字解/音叶）、天象地象动物梦吉凶、梦物五行生克、起数成卦；问具体梦象时查 4686 条《周公解梦》词库',
    source: '《周公解梦》「飞上天富贵大吉……」及民间汇编 4686 条梦象；《三命通会》「或以意断、或以物象、或以字解、或以音叶」',
  },
  {
    key: 'lingqi', name: '灵棋三经四纬构卦', shortName: '查灵棋', handler: 'lingqi',
    triggers: ['灵棋', '灵棋经', '三经四纬', '六十四式'],
    note: '三枚君臣民各 1-4 点（少阳/少阴/太阳/老阴）、4×4×4 六十四式、式名卦名、阴阳得敌',
    source: '《灵棋经》「以三为经、四为纬，三以上为君中为臣下为民，四以一为少阳二为少阴三为太阳四为老阴」',
  },
  {
    key: 'xiangs', name: '相法五行五官', shortName: '查相法', handler: 'xiangs',
    triggers: ['相法', '面相', '五官', '三停', '五岳', '骨格'],
    note: '五行局（木火土金水形）、五官配五行、三停（少年/中年/老景）、五岳朝拱、骨格气色',
    source: '《神相全编》「先观骨格、次看五行……五岳俱朝贵压朝班」；《柳庄相法》部位旺气定五行',
  },
  {
    key: 'naming', name: '命名天干方位', shortName: '起名占', handler: 'naming',
    triggers: ['起名', '取名', '命名', '天干方位'],
    note: '天干方位（东南西北中）、五行五常（仁礼信义智）、八字补缺、卦德配名、避讳',
    source: '《三命通会》「东方甲乙南方丙丁……五行之位也」「水者其性智、火者其性礼、木者其性仁、金者其性义、惟土主信」',
  },
  {
    key: 'misc', name: '五运六气生成数', shortName: '查五运', handler: 'misc',
    triggers: ['五运', '六气', '司天', '在泉', '运气'],
    note: '五运生成数（生/成）、太过不及、六气配五行、司天在泉、正化对化',
    source: '《三命通会》「正化者从本生数、对化者从标成数；太过者其数成、不及者其数生」',
  },
  {
    key: 'divination-slips', name: '签占诸葛神数', shortName: '抽签占', handler: 'divination-slips',
    triggers: ['抽签', '签诗', '诸葛神数', '灵签', '求签'],
    note: '诸葛神数报三字起卦（百十个位、减 384）、签诗、灵签圣意、吉凶六等',
    source: '《秘本诸葛神数》「以三字为度，第一字作百数……减三百八十四」；《护国嘉济江东王灵签》圣意',
  },
  {
    key: 'kangxi', name: '康熙字典查字', shortName: '查康熙笔画', handler: 'kangxi',
    triggers: ['康熙字典', '康熙笔画', '查字典', '部首笔画', '繁体拼音'],
    note: '按 214 部首的康熙笔画 + 部外笔画查字：部首、部外、康熙笔画、繁体、拼音，单字附数理五行',
    source: '库外《康熙字典》部首检字体例「每字先标部首，次列部外笔画」（笔画数据按 Unicode Unihan kRSUnicode 复原）',
  },
  {
    key: 'wuge', name: '五格剖象姓名', shortName: '排五格', handler: 'wuge',
    triggers: ['五格剖象', '五格', '三才配置', '三才数理', '姓名学'],
    note: '按康熙笔画立天格/人格/地格/外格/总格，配数理五行、三才生克与 81 数理吉凶，复姓可指定',
    source: '近世通行五格剖象与 81 数理（库外，证据档 C）；笔画口径同库外《康熙字典》部首体例',
  },
  {
    key: 'guanyin', name: '观音灵签百签', shortName: '查观音签', handler: 'guanyin',
    triggers: ['观音灵签', '观音签', '观音百签', '百签', '签号'],
    note: '库外观音灵签一百支：按签号取签名、等第、签诗、解曰、分门断语、典故、详解，或按关键词检索',
    source: '库外《观音灵签》一百支（民间流通本，简等制上/中/下签，证据档 C，与库内护国嘉济江东王灵签异本）',
  },
  {
    key: 'taiyi-bamen', name: '太乙八门入式', shortName: '排太乙门', handler: 'taiyi-bamen',
    triggers: ['太乙八门', '八门入式', '太乙门', '八门诀'],
    note: '以日干入式：甲日定起宫、本干推进干序，阳日顺行阴日逆行，落九宫配八门，并看门值三奇',
    source: '《黄帝太乙八门入式诀》「阳卦顺行门则逆干……阴卦逆行门则顺干……合乙丙丁便是吉，门值三奇宜出行」',
  },
  {
    key: 'kanyu', name: '撼龙九星峦头', shortName: '看峦头', handler: 'kanyu',
    triggers: ['撼龙经', '九星峦头', '峦头', '峰形'],
    note: '撼龙经九星配五行、峰形与吉凶（三吉贪巨禄），并看主星对星生克与青乌经峦头纲领',
    source: '《撼龙经》「贪狼一木势尖强……巨门一土少人知……九星行龙皆要禄」；《青乌经》「大水洋朝，无极之贵。空阔平夷，生气秀丽」',
  },
  {
    key: 'qizheng', name: '七政四余立命', shortName: '看星命', handler: 'qizheng',
    triggers: ['七政四余', '星命总括', '立命垣次', '四余'],
    note: '二十八宿配七政垣次，命宿定正垣/偏垣；四余（计罗孛气）独行或冲突判词',
    source: '《星命总括》「一太阳者午为正宫星为正垣……若正月酉时四月午时十月子时立命在午……会孛为太乙抱蟾皆为贵格」；《星命溯源》「四余不宜冲突，惟喜独行为佳」',
  },
  {
    key: 'wuxing-dayi', name: '五行生成数', shortName: '查五行数', handler: 'wuxing-dayi',
    triggers: ['五行生成数', '五行大义', '生成数', '生数成数'],
    note: '五行各配生数、成数、方位与干支（水一六、火二七、木三八、金四九、土五十），并看日柱天干地支五行',
    source: '《五行大义》「北方亥子水也生数一……故水成数六也……中央戊己土也生数五……故土成数十也」',
  },
  {
    key: 'jingfang-bagong', name: '京房八宫卦序', shortName: '查八宫卦', handler: 'jingfang-bagong',
    triggers: ['京房八宫', '八宫卦', '八宫卦序', '京氏易传'],
    note: '八宫各领八卦（本宫、一世至五世、游魂、归魂），逐卦定所属宫、世次与世应爻位',
    source: '《京氏易传》「凡八卦分为八宫，每宫八卦，八八六十四卦。定吉凶，配人事」',
  },
  {
    key: 'huozhulin', name: '火珠林卦身', shortName: '查卦身', handler: 'huozhulin',
    triggers: ['火珠林', '卦身', '火珠林卦身'],
    note: '按世爻阴阳与爻位定卦身：阳世从子月起，阴世从午月起，数至世爻',
    source: '《火珠林》「卦身当一亲……阳世则从子月起，阴世还当午月生，此即卦身也」',
  },
  {
    key: 'bingjian', name: '冰鉴五行形相', shortName: '看五行形相', handler: 'bingjian',
    triggers: ['冰鉴', '五行形相', '形相顺逆合', '冰鉴五行'],
    note: '《冰鉴》五行形相顺合（木带火、水带木）、逆合（金带火、水带土、木带金）与逆合反例',
    source: '《冰鉴》「木合火，水合木，此顺而合……金与火仇，有时合火……此逆而合者，其贵非常」',
  },
  {
    key: 'yanqin', name: '演禽二十八宿', shortName: '查禽星', handler: 'yanqin',
    triggers: ['演禽', '禽星', '二十八宿禽星', '三十六禽'],
    note: '二十八宿配禽星名例（角木蛟、亢金龙等）与十二支三十六禽歌，按当日值宿与日支取禽',
    source: '《演禽通纂》「二十八宿名例：角木蛟、亢金龙……」「寅山虎狸豹，卯林兔狐貉……丑田牛獬龟」',
  },
  {
    key: 'ershisishan', name: '二十四山兼向', shortName: '查山向', handler: 'ershisishan',
    triggers: ['二十四山', '山向', '兼向', '罗经图'],
    note: '《二十四山八卦罗经图》四十八向逐条断语：二十四山各兼左右两山，按山向查原书条文',
    source: '《二十四山八卦罗经图》「壬山兼子：主子孙富贵，房房皆吉……子山兼癸：初代子孙人丁，广进田庄千万万……」',
  },
  {
    key: 'suixing', name: '岁星纪年', shortName: '查岁星', handler: 'suixing',
    triggers: ['岁星纪年', '岁星', '摄提格', '五星占'],
    note: '《马王堆汉墓帛书五星占》十二岁名（摄提格至赤奋若）与岁星所在宿次，按年支查岁名',
    source: '《马王堆汉墓帛书五星占》「岁星以正月与营室晨出东方，其名为摄提格……以八月与轸晨出东方，其名为作噩……十二岁而周」',
  },
  {
    key: 'yuxiaji', name: '玉匣记日辰', shortName: '查玉匣日', handler: 'yuxiaji',
    triggers: ['玉匣记', '玉匣日辰', '十恶大败', '十恶日', '伏断日'],
    note: '《玉匣記》十恶大败（年干/农历月/日干支）、十恶日歌诀十日、伏断日（日支→星）',
    source: '《玉匣記》「甲己年三月戊戌……此是年干大败」「甲辰乙巳与壬申……十位神」「子日虚星……亥日壁星」',
  },
  {
    key: 'jinfujing', name: '金符经九星', shortName: '查金符星', handler: 'jinfujing',
    triggers: ['金符经', '九星值日', '金符星', '值日九星'],
    note: '《玉匣記》金符經九星：四孟起妖星、四仲起惑星、四季起禾刀，逐日顺行；煞贡、直星、人专为吉星',
    source: '《玉匣記》「正月、四月、七月、十月四孟之月甲子日起妖星……二月、五月、八月十一月四仲之月甲子日起惑星……三月、六月、九月十二月四季之月甲子日起禾刀」',
  },
  {
    key: 'cuiguan', name: '催官篇三吉六秀', shortName: '查催官龙', handler: 'cuiguan',
    triggers: ['催官篇', '三吉六秀', '催官龙', '六秀'],
    note: '《催官篇》二十四山龙位分三吉（震庚亥）、六秀（巽辛艮丙兑丁）与常山',
    source: '《催官篇》「龙以二十四山分阴阳，以震庚亥为三吉，巽辛艮丙兑丁为六秀，而着其变换受穴吉凶之应」',
  },
  {
    key: 'renlun', name: '人伦大统赋五官六府', shortName: '查五官六府', handler: 'renlun',
    triggers: ['人伦大统赋', '五官六府', '六府'],
    note: '《人伦大统赋》五官（目耳鼻口人中）与六府（两辅骨两颧骨两颐骨）部位索引',
    source: '《人伦大统赋》「五官者，一口二鼻三耳四目五人中……六府者，两辅骨两颧骨两颐骨」',
  },
  {
    key: 'tianyu', name: '天玉经三卦', shortName: '查三卦', handler: 'tianyu',
    triggers: ['天玉经', '三卦', '江东卦', '江西卦', '南北卦'],
    note: '《天玉经》二十四龙分江东、江西、南北三卦，各收贪巨武三吉砂水',
    source: '《天玉经》「以二十四龙分为三卦，江东一卦，江西一卦……自寅至丙止为江东一卦……申庚酉辛戌乾亥壬为第二卦……午丁未坤子癸丑艮共为一卦」',
  },
  {
    key: 'guibu', name: '龟卜六属', shortName: '查六龟', handler: 'guibu',
    triggers: ['龟卜', '六龟', '卜法详考', '龟属'],
    note: '《卜法详考》所引周礼六龟名物：天灵、地绎、东果、西靁、南猎、北若，按方色与体辨',
    source: '《卜法详考》「天龟曰灵属，地龟曰绎属，东龟曰果属，西龟曰靁属，南龟曰猎属，北龟曰若属，各以其方之色与其体辨之」',
  },
  {
    key: 'qingnang', name: '青囊奥语玄空九星', shortName: '查青囊星', handler: 'qingnang',
    triggers: ['青囊奥语', '玄空九星', '青囊星', '坤壬乙'],
    note: '《青囊奥语》四句山向配九星：坤壬乙巨门、艮丙心破军、巽辰亥武曲、甲癸申贪狼',
    source: '《青囊奥语》「坤壬乙，巨门从头出；艮丙心，位位是破星；巽辰亥，尽是武曲位；甲癸申，贪狼一路行」',
  },
  {
    key: 'xufu', name: '许负相法十六篇', shortName: '查许负相', handler: 'xufu',
    triggers: ['许负相法', '相法十六篇', '许负', '相目篇', '相鼻篇', '相手篇'],
    note: '《许负相法》相目、相鼻、相人中、相耳、相唇、相口、相齿、相舌、相胸、相腹、相手、相脚、相阴、相尿屎、相行、听声十六篇',
    source: '《许负相法》「相目篇第一：目秀而长，必近君王……相鼻篇第二：鼻准洪直，富贵无极……听声篇第十六：声小亮高，贤贵之极」',
  },
  {
    key: 'liuren-jiang', name: '六壬十二天将', shortName: '查天将', handler: 'liuren-jiang',
    triggers: ['六壬十二天将', '十二天将', '天将名物', '螣蛇'],
    note: '《六壬心镜》贵人旦暮十二天将：天乙贵人、螣蛇、朱雀、六合、勾陈、青龙、天后、太阴、玄武、太常、白虎、天空及其所配干支五行',
    source: '《六壬心镜》「贵人旦暮：天乙贵人己丑土将，前一螣蛇丁巳火将……后六天空戊戌土将」',
  },
  {
    key: 'taiyi-jing', name: '太乙九宫行宫', shortName: '查太乙宫', handler: 'taiyi-jing',
    triggers: ['太乙九宫', '太乙行宫', '太乙所在', '太乙金镜'],
    note: '《太乙金镜式经·推太乙所在法》积年依周纪 360、元法 72、小周 24 取余，三约取宫数，行八宫不游中五',
    source: '《太乙金镜式经》「置上元积年以周纪法三百六十去之不尽以元法七十二去之又不尽以太乙小周法二十四除之又不尽以三约之为宫数……命起一宫顺行八宫不游中五」',
  },
  {
    key: 'yuguan', name: '玉管照神五行形', shortName: '查五行形', handler: 'yuguan',
    triggers: ['玉管照神', '玉管照神局', '五行形', '形相得'],
    note: '《玉管照神局》五行形喜忌：金方、木瘦、水肥、火尖、土浊，及相得五条',
    source: '《玉管照神局》「金不嫌方，木不嫌瘦，水不嫌肥，火不嫌尖，土不嫌浊；似金得金刚毅深，似木得木资财阜……」',
  },
  {
    key: 'shenxiang', name: '神相全编六府', shortName: '查神相六府', handler: 'shenxiang',
    triggers: ['神相全编', '神相六府', '天府', '人府', '地府'],
    note: '《神相全编》以天府、人府、地府为六府，逐府列部位、宜忌与主运，与《人伦大统赋》说并存',
    source: '《神相全编》「天庭日月二角为天府，宜方圆明净，不宜露骨……两颧为人府……地角边腮为末景地府……一府就掌十年之富盛」',
  },
  {
    key: 'qimen-yuan', name: '奇门三元定例', shortName: '查奇门三元', handler: 'qimen-yuan',
    triggers: ['奇门三元', '六甲三元', '三元定例', '上中下元'],
    note: '《奇门旨归》六甲三元定例：六十甲子每十五日一块，前五上元、中五中元、后五下元',
    source: '《奇门旨归》「六甲三元定例：上元甲子乙丑丙寅丁卯戊辰，中元己巳庚午辛未壬申癸酉，下元甲戌乙亥丙子丁丑戊寅……」',
  },
  {
    key: 'liuren-yuejiang', name: '六壬十二月将', shortName: '查月将', handler: 'liuren-yuejiang',
    triggers: ['六壬十二月将', '十二月将', '月将名物', '登明'],
    note: '《六壬心镜》十二月将名与所属支：登明亥、河魁戌、从魁酉、传送申、小吉未、胜光午、太乙巳、天罡辰、太冲卯、功曹寅、大吉丑、神后子',
    source: '《六壬心镜》「登明亥神，河魁戌神，从魁酉神，传送申神，小吉未神，胜光午神，太乙巳神，天罡辰神，太冲卯神，功曹寅神，大吉丑神，神后子神」',
  },
  {
    key: 'liuren-changsheng', name: '六壬长生起例', shortName: '查长生', handler: 'liuren-changsheng',
    triggers: ['六壬长生', '长生起例', '十干长生', '五生四长生'],
    note: '《六壬寻源》十干长生（阳顺阴逆）与五行四长生，临官取十干禄位',
    source: '《六壬寻源》「甲木长生在亥，自亥顺行至寅乃临官也；乙木长生在午，自午逆行，至卯亦临官也」「甲乙寅卯木长生在亥，丙丁巳午火长生在寅……」',
  },
  {
    key: 'zhaijing', name: '宅经五虚五实', shortName: '查宅经虚实', handler: 'zhaijing',
    triggers: ['五虚五实', '黄帝宅经', '宅经虚实', '宅经'],
    note: '《黄帝宅经》五虚（宅大人少、宅门大内小等）与五实（宅小人多、宅大门小等）逐条条文',
    source: '《黄帝宅经》「宅大人少一虚，宅门大内小二虚，墙院不完三虚，井鳌不处四虚，宅地多屋少庭院广五虚……」',
  },
  {
    key: 'renshen', name: '人神所在', shortName: '查人神', handler: 'renshen',
    triggers: ['人神所在', '玉匣人神', '人神表', '针灸忌'],
    note: '《玉匣記》日干人神（甲头、乙项、丙肩背……）与日支人神（子目、丑耳、寅胸……）两表',
    source: '《玉匣記》「甲日乙日丙日丁日戊日己日庚日辛日壬日癸日：头项肩背胸肋腹背膝脾肾足；子日丑日寅日卯日辰日巳日午日未日申日酉日戌日亥日：目耳胸足腰手……」',
  },
  {
    key: 'nayin', name: '六十甲子纳音', shortName: '查纳音', handler: 'nayin',
    triggers: ['六十甲子纳音', '纳音', '海中金', '纳音五行'],
    note: '《五行精纪》六十甲子纳音：两两一组共三十纳音，按干支序查纳音',
    source: '《五行精纪》「甲子乙丑海中金，丙寅丁卯炉中火，戊辰己巳大林木，庚午辛未路旁土，壬申癸酉剑锋金……」',
  },
  {
    key: 'zhaifa', name: '宅法举隅相局', shortName: '查水局', handler: 'zhaifa',
    triggers: ['宅法举隅', '相局', '水局', '凭水立局'],
    note: '《宅法举隅》凭水立局：南坎、北离、东兑、西震、东南乾、西南艮、西北巽、东北坤、四面中宫',
    source: '《宅法举隅》「阳宅凭水立局，水在南为坎局，水在北为离局，水在东为兑局，水在西为震局……」',
  },
  {
    key: 'zhaifa-fangwei', name: '宅法举隅方位', shortName: '查宅方位', handler: 'zhaifa-fangwei',
    triggers: ['宅法举隅方位', '二十四山分隶八卦', '九星五行', '洛书九星'],
    note: '《宅法举隅》二十四山分隶八卦（每宫三山）与洛书九星五行（坎一白水至离九紫火）',
    source: '《宅法举隅》「二十四山，分隶八卦，每一卦统管三山：壬子癸为坎属水，丑艮寅为艮属土……坎一白水，坤二黑土，震三碧木……」',
  },
  {
    key: 'sanyuanlong', name: '地理古镜歌三元龙', shortName: '查三元龙', handler: 'sanyuanlong',
    triggers: ['地理古镜歌', '三元龙', '天元龙', '地元龙', '人元龙'],
    note: '《地理古镜歌》十二支三元：子午卯酉天元、辰戌丑未地元、寅申巳亥人元',
    source: '《地理古镜歌》「子午卯酉天元存……辰戌丑未地元观……寅申巳亥人元名」',
  },
  {
    key: 'zhaifa-xing', name: '宅法举隅相形', shortName: '查宅形', handler: 'zhaifa-xing',
    triggers: ['宅法举隅相形', '相形宜忌', '推车', '扛轿', '火星拖尾'],
    note: '《宅法举隅》相形宜忌（高厚、方正、前低后高）与五凶式（推车、扛轿、火星拖尾、木星垂、金星卷翅）',
    source: '《宅法举隅》「宅址宜取高厚，最忌低湿……名曰推车……名曰扛轿……名曰火星拖尾……名曰木星垂……名曰金星卷翅」',
  },
  {
    key: 'yuxiaji-riji', name: '玉匣日忌', shortName: '查玉匣日忌', handler: 'yuxiaji-riji',
    triggers: ['玉匣日忌', '火星日', '长短星日', '九土鬼日', '上朔日'],
    note: '《玉匣記》火星日、长短星日、九土鬼日、上朔日四表，按农历月日、日柱与年干核对',
    source: '《玉匣記》「火星日：正四七十乙丑甲戌癸未壬辰辛丑庚戌己未……九土鬼日：乙酉癸巳甲午辛丑壬寅己酉庚戌丁巳戊午……上朔日：甲年癸亥……」',
  },
  {
    key: 'tiande', name: '玉照天德', shortName: '查天德', handler: 'tiande',
    triggers: ['玉照天德', '天德表', '十二月天德', '天德合'],
    note: '《玉照定真经》注十二月天德：正丁、二坤、三壬、四辛、五乾、六甲、七癸、八艮、九丙、十乙、十一巽、十二庚；天德合按干合/支合',
    source: '《玉照定真经》「天德者，正丁、二坤、三壬、四辛、五乾、六甲、七癸、八艮、九丙、十乙、十一巽、十二庚」',
  },
  {
    key: 'daozhang', name: '葬法倒杖十二法', shortName: '查倒杖', handler: 'daozhang',
    triggers: ['葬法倒杖', '倒杖十二法', '顺杖', '逆杖', '缩杖', '离杖'],
    note: '《葬法倒杖》倒杖十二法名目与首句要义；底本节录存十一法，第十二法原缺',
    source: '《葬法倒杖》「倒杖十二法：顺杖、逆杖、缩杖、离杖、没杖、穿杖、斗杖、截杖、对杖、缀杖、犯杖」',
  },
  {
    key: 'sijing', name: '青囊序四经五行', shortName: '查四经五行', handler: 'sijing',
    triggers: ['青囊序', '四经五行', '天空卦'],
    note: '《青囊序》外篇四经五行：子寅辰乾丙乙金、午申戌坤壬辛木、卯巳丑庚艮丁水、酉亥未巽甲癸火',
    source: '《青囊序》「其以子寅辰乾丙乙为金，午申戌坤壬辛为木，卯巳丑庚艮丁为水，酉亥未巽甲癸为火」',
  },
  {
    key: 'rudiyan', name: '入地眼阴阳配向', shortName: '查水向配', handler: 'rudiyan',
    triggers: ['入地眼', '阴阳配向', '水向相配', '八路水向'],
    note: '《入地眼全书》八路水与向八卦夫妇相配：坤水乾向、乾水坤向、巽水卯向、卯水巽向等',
    source: '《入地眼全书》「坤水来，立乾向；乾水来，立坤向；巽水来，立卯向；卯水来，立巽向；午水来，立子向；子水来，立午向；酉水来，立艮向；艮水来，立酉向」',
  },
  {
    key: 'xingxin', name: '地理醒心录龙虎十格', shortName: '查龙虎格', handler: 'xingxin',
    triggers: ['地理醒心录', '龙虎十格', '十吉格', '十凶格'],
    note: '《地理醒心录》龙虎十吉格（降伏、比和……）与十凶格（相斗、相吞……）名目',
    source: '《地理醒心录》「十吉格曰：降伏、比和、逊让、排衙、带印、带笏、带剑、带牙刀、交会、开睁是也；十凶格曰：相斗、相吞、相射、飞走、推车、折臂、反背、短缩、顺撺、交路是也」',
  },
  {
    key: 'wulong', name: '入地眼五龙难下', shortName: '查五龙', handler: 'wulong',
    triggers: ['五龙难下', '入地眼五龙', '难下龙'],
    note: '《入地眼全书》二十四龙中五龙难下：亥龙左乾右壬、辛龙左酉右戌、午龙左丙右丁、巽龙左辰右巳、卯龙左甲右乙',
    source: '《入地眼全书》「二十四龙惟有五龙难下：一亥龙，左乾右壬；一辛龙，左酉右戌；一午龙，左丙右丁；一巽龙，左辰右巳；一卯龙，左甲右乙」',
  },
  {
    key: 'yuzhao', name: '玉照四阳阴覆', shortName: '查四阳阴覆', handler: 'yuzhao',
    triggers: ['玉照四阳', '四阳俱立', '阴覆全逢', '玉照阴阳'],
    note: '《玉照定真经》四柱天干阴阳计数：四阳俱立、阴覆全逢、阳多阴少、阴多阳少、阴阳各半',
    source: '《玉照定真经》「四阳俱立，定知难有阴尊；阴覆全逢，不见阳尊老寿。阳干者甲丙戊庚壬，阴干者乙丁己辛癸」',
  },
  {
    key: 'zangshu', name: '葬书四势五害', shortName: '查四势五害', handler: 'zangshu',
    triggers: ['葬书', '四势五害', '四势朝明', '五害不亲'],
    note: '《葬书》四势（龙虎主客）、五害（童断石独过）与四兽吉形（玄武垂头、朱雀翔舞、青龙蜿蜒、白虎驯俯）',
    source: '《葬书》「四势朝明，五害不亲。四势即龙、虎、主、客也……五害者，童、断、石、独、过也。玄武垂头，朱雀翔舞，青龙蜿蜒，白虎驯俯」',
  },
  {
    key: 'shiguan', name: '神相全编十观', shortName: '查十观', handler: 'shiguan',
    triggers: ['神相十观', '相法十观', '十观', '取五官六府'],
    note: '《神相全编》十观名目：取威仪、看敦重及精神、取清浊、看头圆顶额高、看五岳及三停、取五官六府、取腰圆背厚、取手足、取声音与心田；底本节录存九观',
    source: '《神相全编》「十观：一取威仪……二看敦重及精神……六取五官六府……九取声音与心田」',
  },
  {
    key: 'liuzhuang', name: '柳庄五行贵贱', shortName: '查柳庄五行', handler: 'liuzhuang',
    triggers: ['柳庄相法', '五行贵贱', '左耳金星', '柳庄五行'],
    note: '《柳庄相法》面部五行分属：左耳金、右耳木、额火、口水、鼻土；并五官六府分属',
    source: '《柳庄相法》「左耳金星，右耳木星，额为火星，口为水星，鼻为土星」',
  },
  {
    key: 'tianyuan', name: '天元五歌三元方位', shortName: '查三元方位', handler: 'tianyuan',
    triggers: ['天元五歌', '三元方位', '上元离坤兑巽', '下元乾艮震坎'],
    note: '《天元五歌》上元四卦（离坤兑巽）与下元四卦（乾艮震坎）方位归类',
    source: '《天元五歌》「上元离坤兑巽，下元以乾艮震坎分配于玄空二十四山中」',
  },
  {
    key: 'tieguandao', name: '神相铁关刀相气三才', shortName: '查相气三才', handler: 'tieguandao',
    triggers: ['神相铁关刀', '相气三才', '三才部位', '气从骨来'],
    note: '《神相铁关刀》相气秘诀：气属实从骨来、色属虚从肉现；天地人三才部位（额至眉、眉至准、人中至地阁）',
    source: '《神相铁关刀》「气与色不同，色属虚，气属实；气从骨来，色从肉现……自额至眉为天，自眉至准为人，自人中至地阁为地」',
  },
  {
    key: 'gongdu', name: '公笃相法痣相', shortName: '查痣相', handler: 'gongdu',
    triggers: ['公笃相法', '痣相', '面无善痣', '结喉痣'],
    note: '《公笃相法》痣相：吉痣（足心、阴上、脐之上下、膝、乳、螺骨）、凶痣（结喉、腰肾、面痣露出）与痣/记/斑形态',
    source: '《公笃相法》「全身之痣，惟结喉一痣最凶……痣佳者，惟足心生正方贵……黑红而高者为痣，红而平者为记，黑而平者为斑」',
  },
  {
    key: 'shengqi', name: '玉照生气', shortName: '查生气', handler: 'shengqi',
    triggers: ['玉照生气', '三合生气', '生气方'],
    note: '《玉照定真经》注三合生气：亥卯未→亥、申子辰→申、巳酉丑→巳、寅午戌→寅',
    source: '《玉照定真经》「生气三合生方者为生气：亥卯未人在亥，申子辰人在申，巳酉丑人在巳，寅午戌人在寅」',
  },
  {
    key: 'yangzhai', name: '阳宅指南五要诀', shortName: '查阳宅五要', handler: 'yangzhai',
    triggers: ['阳宅指南', '五要诀', '看宅命', '看宅体', '看生向'],
    note: '《阳宅指南》五要诀：看宅命、看宅体、看生向、辅弼星、开门引路',
    source: '《阳宅指南》「第一要诀看宅命……第二要诀看宅体……第三要诀看生向……第四要诀辅弼星……第五开门引路诀」',
  },
  {
    key: 'zhoubi', name: '周髀算经勾股', shortName: '算勾股', handler: 'zhoubi',
    triggers: ['周髀算经', '勾股', '句股', '勾三股四'],
    note: '《周髀算经》句广三、股修四、径隅五与句股各自乘并而开方除之术',
    source: '《周髀算经》「以为句广三，股修四，径隅五……句股各自乘，并而开方除之，得邪至日」',
  },
  {
    key: 'rigao', name: '周髀日高术', shortName: '算日高', handler: 'rigao',
    triggers: ['周髀日高', '日高术', '日下六万里', '日径千二百五十里'],
    note: '《周髀算经》日高术：表高八尺、表间二千里、影差二寸、前影六尺，算日下、日高、邪至日与日径',
    source: '《周髀算经》「从髀至日下六万里而髀无影，从此以上至日则八万里……句股各自乘，并而开方除之，得邪至日……日晷径千二百五十里」',
  },
  {
    key: 'zhaifa-wuyao', name: '宅法举隅五要', shortName: '查宅法五要', handler: 'zhaifa-wuyao',
    triggers: ['宅法举隅五要', '相宅五要', '地门衢峤隅空'],
    note: '《宅法举隅》自序相宅五要：地、门、衢、峤、隅空',
    source: '《宅法举隅》「其宗要盖有五几，一曰地，二曰门，三曰衢，四曰峤，五曰隅空」',
  },
  {
    key: 'cuiguan-shen', name: '催官四神八将', shortName: '查四神八将', handler: 'cuiguan-shen',
    triggers: ['催官四神', '四神八将', '三火三阳', '催官八将'],
    note: '《催官篇》四神（乾坤艮巽）、八将（甲庚壬丙乙辛丁癸）、三火（午天官、丙地禄、丁人爵）、三阳（巽丙丁）',
    source: '《催官篇》「四神乾坤艮巽也，八将甲庚壬丙乙辛丁癸也，三火午为天官火，丙为地禄火，丁为人爵火也，三阳巽丙丁也」',
  },
  {
    key: 'moleying', name: '公笃相法痣应', shortName: '查痣应', handler: 'moleying',
    triggers: ['公笃痣应', '痣应', '上应下口诀', '额应膝上'],
    note: '《公笃相法》痣位上应下口诀：额应膝上胸面前、耳应股肱轮肘边、印堂偏应心窝前等',
    source: '《公笃相法》「额应膝上胸面前，耳应股肱轮肘边，目后须知乳与腋，两颧多应少胁间……」',
  },
  {
    key: 'sanqi', name: '三命通会三奇', shortName: '查三奇', handler: 'sanqi',
    triggers: ['三命三奇', '天上三奇', '地下三奇', '人中三奇'],
    note: '《三命通会·论三奇》天上三奇甲戊庚、地下三奇乙丙丁、人中三奇壬癸辛；按四柱天干顺排检',
    source: '《三命通会》「顺十干神甲戊庚……乙丙丁……癸壬辛」',
  },
  {
    key: 'yuede', name: '三命通会月德', shortName: '查月德', handler: 'yuede',
    triggers: ['三命月德', '月德合', '月德'],
    note: '《三命通会》论天月德：申子辰壬、亥卯未甲、寅午戌丙、巳酉丑庚；月德合壬丁、甲己、丙辛、庚乙',
    source: '《三命通会》「申子辰会酉出庚入垣于壬，亥卯未会午出丙入垣于甲，寅午戌会卯出甲入垣于丙，巳酉丑会子出壬入垣于庚，故壬甲丙庚谓之月德」',
  },
  {
    key: 'yueji', name: '玉匣月忌', shortName: '查月忌', handler: 'yueji',
    triggers: ['玉匣月忌', '月忌日', '杨公忌日', '百事忌'],
    note: '《玉匣記》月忌日（初五、十四、二十三）与杨公忌日十二月表，按农历月日核对',
    source: '《玉匣記》「月忌日：初五十四二十三，年年月月在人间」「杨公忌日：正月十三，二月十一……十二月十九」',
  },
  {
    key: 'baiji', name: '玉匣彭祖百忌', shortName: '查百忌', handler: 'baiji',
    triggers: ['彭祖百忌', '百忌日', '甲不开仓', '玉匣百忌'],
    note: '《玉匣記》彭祖百忌：十干日忌（甲不开仓、乙不栽植……）与十二支日忌（子不问卜、丑不冠带……）',
    source: '《玉匣記》「甲不开仓，财物耗亡；乙不栽植，千株不长……子不问卜，自惹灾殃；丑不冠带，主不还乡……」',
  },
  {
    key: 'shenhao', name: '玉匣神号鬼哭', shortName: '查神号鬼哭', handler: 'shenhao',
    triggers: ['神号日', '鬼哭日', '神号鬼哭', '玉匣神号'],
    note: '《玉匣記》十二月神号日支表与鬼哭日支表，按农历月与日支核对',
    source: '《玉匣記》「神号日：正月戌日，二月亥日，三月子日……鬼哭日：正月未日，二月戌日，三月辰日……」',
  },
  {
    key: 'renshen-shi', name: '人神所在时', shortName: '查时人神', handler: 'renshen-shi',
    triggers: ['人神所在时', '人神时', '时人神'],
    note: '《玉匣記》十二时人神：子踝、丑头、寅耳、卯面、辰项、巳乳、午胸肋、未腹、申心、酉膝、戌腰阴、亥股',
    source: '《玉匣記》「子时踝，丑时头，寅时耳，卯时面，辰时项，巳时乳，午时胸肋，未时腹，申时心，酉时膝，戌时腰阴，亥时股」',
  },
  {
    key: 'tianfan', name: '玉匣天翻地覆时', shortName: '查翻覆时', handler: 'tianfan',
    triggers: ['天翻地覆时', '玉匣翻覆时', '天翻地覆'],
    note: '《玉匣記》十二月天翻地覆时：正月巳亥、二月辰戌、三月申酉……十二月卯巳',
    source: '《玉匣記》「正月巳亥时，二月辰戌时，三月申酉时，四月巳申时，五月丑卯时，六月子午时……」',
  },
  {
    key: 'sili', name: '玉匣四离四绝', shortName: '查四离四绝', handler: 'sili',
    triggers: ['四离四绝', '四离日', '四绝日', '玉匣四离'],
    note: '《玉匣記》四离（春分、秋分、夏至、冬至前一日）与四绝（立春、立夏、立秋、立冬前一日）',
    source: '《玉匣記》「四离日：春分、秋分、夏至、冬至，俱前一日。四绝日：立春、立夏、立秋、立冬，俱前一日」',
  },
  {
    key: 'tanbing', name: '玉匣探病与上官忌', shortName: '查探病忌', handler: 'tanbing',
    triggers: ['四不详日', '探病忌日', '探病忌', '玉匣探病', '上官初四'],
    note: '《玉匣記》四不详日（农历初四、初七、十六、十九、二十八）与探病忌日六干支',
    source: '《玉匣記》「上官初四不为祥，初七十六最堪伤，十九更嫌二十八」「探病忌日：壬寅壬午连庚午，甲寅乙卯己卯妨」',
  },
  {
    key: 'yilong', name: '疑龙十问', shortName: '查疑龙十问', handler: 'yilong',
    triggers: ['疑龙十问', '疑龙经十问', '抱养僧道', '主客山疑龙'],
    note: '《疑龙经》十问标题：抱养及僧道嗣续、公位、公位盛衰、阳宅、阳地大小、主客山、形真假、幹作枝衰、穴有花假、博换',
    source: '《疑龙经》「一问抱养及僧道嗣续疑龙如何……六问主客山疑龙如何……十问博换疑龙如何」',
  },
  {
    key: 'ershisisha', name: '葬法倒杖二十四砂', shortName: '查二十四砂', handler: 'ershisisha',
    triggers: ['二十四砂葬法', '二十四砂', '担伞', '正葬', '悬棺'],
    note: '《葬法倒杖》附二十四砂葬法名目与首句要义；底本牵弓重出，去重存二十四',
    source: '《葬法倒杖》「附：二十四砂葬法……担伞、正葬、打开、悬棺、垒坟、大小剜蓝……」',
  },
  {
    key: 'shunni', name: '玉匣四顺四逆', shortName: '查四顺四逆', handler: 'shunni',
    triggers: ['四顺四逆', '四顺日', '四逆日', '玉匣四顺'],
    note: '《玉匣記》四顺日（建宜行、成宜离、寅宜往、卯宜归）与四逆日（申不行、酉不离、七不往、八不归）',
    source: '《玉匣記》「四顺日：建宜行，成宜离，寅宜往，卯宜归，出行吉。四逆日：申不行，酉不离，七不往，八不归，出行忌」',
  },
  {
    key: 'miemo', name: '玉匣灭没日', shortName: '查灭没日', handler: 'miemo',
    triggers: ['灭没日', '玉匣灭没', '灭没'],
    note: '《玉匣記》四季灭没宿：春氐、夏亢、秋奎、冬危',
    source: '《玉匣記》「灭没日：春，氐；夏，亢；秋，奎；冬，危」',
  },
  {
    key: 'shuihen', name: '玉匣水痕日', shortName: '查水痕日', handler: 'shuihen',
    triggers: ['水痕日', '玉匣水痕'],
    note: '《玉匣記》水痕日：大月初一、初七、十一、十七、二十三、三十；小月初三、初七、十二、二十六',
    source: '《玉匣記》「水痕日：大月：初一、初七、十一、十七、23、三十；小月：初三、初七、十二、二十六」',
  },
  {
    key: 'yuguan-shen', name: '玉管照神相神', shortName: '查玉管相神', handler: 'yuguan-shen',
    triggers: ['玉管相神', '相神深浅', '神深则智深', '玉管照神局'],
    note: '《玉管照神局》相神四目：深浅、用合、近远、瞻视睡卧',
    source: '《玉管照神局》「神之在人，欲其深不欲其浅；神深则智深，神浅则智浅；用则开于眼，合则收于心……」',
  },
  {
    key: 'jianchu-baiji', name: '玉匣建除百忌', shortName: '查建除百忌', handler: 'jianchu-baiji',
    triggers: ['建除百忌', '十二建除宜忌', '建宜出行', '玉匣建除'],
    note: '《玉匣記》十二建除日宜忌：建宜出行、除可服药、满可肆市……闭不竖造',
    source: '《玉匣記》「建宜出行，不可开仓；除可服药，针灸亦良；满可肆市，服药遭殃……闭不竖造，只许安康」',
  },
  {
    key: 'yangzhai-sanyuan', name: '阳宅指南三元水方', shortName: '查三元水方', handler: 'yangzhai-sanyuan',
    triggers: ['三元水方', '上元旺相', '下元流水', '阳宅三元'],
    note: '《阳宅指南》三元水方：上元东北（艮）、下元西南（坤）、中元乾巽中宫（原文作「干异」）',
    source: '《阳宅指南》「下元流水在西南，屋近坤方良气酣；上元旺相在东北，屋近艮水二黑足。中元干异与中宫，三位之中瑞气浓」',
  },
  {
    key: 'zhenfu', name: '镇宅灵符七十二道', shortName: '查镇宅符', handler: 'zhenfu',
    triggers: ['镇宅灵符', '七十二道镇宅符', '镇宅符', '太上秘法镇宅灵符'],
    note: '《太上秘法镇宅灵符》七十二道符目，逐条照录；配套符式由 SVG 代码绘制',
    source: '《太上秘法镇宅灵符》「七十二道镇宅灵符……璇玑八卦之图」下列符目七十二道',
  },
];

import { COMMON_ORDER } from './order.js';
export { COMMON_ORDER } from './order.js';

/** 通用动词：只靠这些词命中时不算实质命中 */
export const GENERIC_TRIGGERS = ['排盘', '排', '查', '看', '解'];

/**
 * 多命中匹配（最长词优先 → 去从属 → 去纯通用词 → 按常用序排）。
 * @param {string} text 用户问句
 * @returns {Array<{feature, hit}>}
 */
export function matchAll(text) {
  const q = String(text || '');
  const found = [];
  for (const f of FEATURES) {
    let best = '';
    for (const t of f.triggers) {
      if (q.includes(t) && t.length > best.length) best = t;
    }
    if (best) found.push({ feature: f, hit: best });
  }
  if (!found.length) return [];

  // 去从属：某功能的命中词是另一功能命中词的真子串 → 剔除
  const pruned = found.filter((a) => !found.some((b) => b !== a && b.hit.length > a.hit.length && b.hit.includes(a.hit)));
  // 有实质命中时滤掉只靠通用词命中的
  const solid = pruned.filter((a) => !GENERIC_TRIGGERS.includes(a.hit));
  const list = solid.length ? solid : pruned;
  // 常用序
  const rank = (k) => {
    const i = COMMON_ORDER.indexOf(k);
    return i < 0 ? 99 : i;
  };
  return list.sort((a, b) => rank(a.feature.key) - rank(b.feature.key));
}

/** 取某项功能的出料函数 */
export function rendererOf(feature) {
  return TEXT_PACK[feature.handler] || null;
}

/** 介绍页用的条目简介（去括号、去编号、取首个短句，超 28 字截断） */
export function briefOf(s) {
  let v = String(s || '')
    .replace(/[（(][^）)]*[）)]/g, '')
    .replace(/C\d+/g, '')
    .replace(/§[\d.]+/g, '')
    .trim();
  v = v.split(/[，。；：]/)[0];
  if (v.length > 28) {
    const cut = Math.max(v.lastIndexOf('·'), v.lastIndexOf('/'));
    v = (cut > 8 ? v.slice(0, cut) : v.slice(0, 28)) + '…';
  }
  return v;
}

/** 功能介绍页的分组数据（settings.introPage 的输入） */
export function catalog() {
  const items = FEATURES.slice().sort((a, b) => {
    const r = (k) => {
      const i = COMMON_ORDER.indexOf(k);
      return i < 0 ? 99 : i;
    };
    return r(a.key) - r(b.key);
  }).map((f) => ({
    key: f.key,
    shortName: f.shortName,
    name: f.name,
    简介: briefOf(f.note),
    资料: f.note,
    依据: f.source || '',
  }));
  return [{ section: BANK_NAME, note: BANK_DESC, count: items.length, items }];
}

/** 结果页/导出图使用的失败兜底文案 */
export const FAIL_NOTE = '这次没能算完，请刷新页面或重新打开应用后再试。';
