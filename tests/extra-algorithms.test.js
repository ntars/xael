/**
 * tests/extra-algorithms.test.js —— 新增七项：太乙八门 / 撼龙九星 / 七政四余 / 五行生成数 / 京房八宫 / 火珠林卦身 / 冰鉴五行
 */
import { taiyiBamenChart } from '../src/core/taiyi-bamen/index.js';
import { JIUXING, fengXing, jiuXingShengKe } from '../src/core/kanyu-core/index.js';
import { liMingYuan, siyuJiXiong } from '../src/core/qizheng/index.js';
import { wuxingShengChengOf, wuxingOfGan, wuxingOfZhi, wuxingOfGanzhi } from '../src/core/wuxing-dayi/index.js';
import { BAGONG, bagongOf, palaceOf } from '../src/core/jingfang-bagong/index.js';
import { linesOf, guashenOf, guashenOfGua } from '../src/core/huozhulin/index.js';
import { bingjianHe } from '../src/core/bingjian/index.js';
import { YANQIN_28, YANQIN_36, yanqinOfXiu } from '../src/core/yanqin/index.js';
import { SHAN_XIANG, shanxiangOf } from '../src/core/ershisishan/index.js';
import { suixingOfBranch } from '../src/core/suixing/index.js';
import { shiEDaBaiOf, shiERiOf, fuduanOf, jinFuJingOf } from '../src/core/yuxiaji/index.js';
import { cuiguanOf, SAN_JI, LIU_XIU } from '../src/core/cuiguan/index.js';
import { WUGUAN, LIUFU, wuguanText } from '../src/core/renlun/index.js';
import { SAN_GUA, tianyuOf } from '../src/core/tianyu/index.js';
import { GUIBU, guibuOf } from '../src/core/guibu/index.js';
import { QINGNANG, qingnangOf } from '../src/core/qingnang/index.js';
import { XUFU_SECTIONS, xufuOf } from '../src/core/xufu/index.js';
import { JIANG_ORDER, JIANG, jiangOf } from '../src/core/liuren-jiang/index.js';
import { taiyiPalaceOfYear, taiyiPalaceOfJinian, taiyiJinianOfYear, TAIYI_PALACES } from '../src/core/taiyi-jing/index.js';
import { YUGUAN_WUXING, yuguanOf } from '../src/core/yuguan/index.js';
import { LIUFU as SHEN_LIUFU, liufuOf as shenLiufuOf } from '../src/core/shenxiang/index.js';
import { qimenYuanOf } from '../src/core/qimen-yuan/index.js';
import { YUEJIANG, yuejiangOf } from '../src/core/liuren-yuejiang/index.js';
import { GAN_CHANGSHENG, WUXING_CHANGSHENG, changshengOf } from '../src/core/liuren-changsheng/index.js';
import { WUXU, WUSHI, zhaijingOf } from '../src/core/zhaijing/index.js';
import { RENSHEN_GAN, RENSHEN_ZHI, renshenOf } from '../src/core/renshen/index.js';
import { NAYIN_60, nayinOf, nayinOfIndex } from '../src/core/nayin/index.js';
import { JU_BY_WATER, juOf } from '../src/core/zhaifa/index.js';
import { SHAN_GUA, GUA_STAR, fangweiOf } from '../src/core/zhaifa-fangwei/index.js';
import { SANYUAN_LONG, sanyuanLongOf } from '../src/core/sanyuanlong/index.js';
import { YI as ZHAI_YI, XIONG as ZHAI_XIONG, xingOf } from '../src/core/zhaifa-xing/index.js';
import { HUOXING, CHANGDUAN, JIUTUGUI, SHANGSHUO, yuxiajiRijiOf } from '../src/core/yuxiaji-riji/index.js';
import { TIANDE_MONTH, tiandeOfMonth } from '../src/core/tiande/index.js';
import { DAOZHANG, daozhangOf } from '../src/core/daozhang/index.js';
import { SIJING, sijingOf } from '../src/core/sijing/index.js';
import { SHUI_XIANG, xiangOfShui } from '../src/core/rudiyan/index.js';
import { JI_GE, XIONG_GE, geOf } from '../src/core/xingxin/index.js';
import { WULONG, wulongOf } from '../src/core/wulong/index.js';
import { YANG_GAN, YIN_GAN, yinyangOf } from '../src/core/yuzhao/index.js';
import { SI_SHI, WU_HAI, SI_SHOU, zangshuOf } from '../src/core/zangshu/index.js';
import { SHIGUAN, shiguanOf } from '../src/core/shiguan/index.js';
import { WUXING_PARTS, WUGUAN as LZ_WUGUAN, LIUFU as LZ_LIUFU, liuzhuangOf } from '../src/core/liuzhuang/index.js';
import { SANYUAN_FANG, tianyuanOf } from '../src/core/tianyuan/index.js';
import { SANCAI, QI_SE, sancaiOf } from '../src/core/tieguandao/index.js';
import { MOLES_GOOD, MOLES_BAD, MOLE_TYPES, gongduOf } from '../src/core/gongdu/index.js';
import { SHENGQI, shengqiOf } from '../src/core/shengqi/index.js';
import { gouguOf, GOUGU_EXAMPLES } from '../src/core/zhoubi/index.js';
import { rigaoOf } from '../src/core/rigao/index.js';
import { WU_YAO as ZHAI_WU_YAO, wuyaoOf as zhaiWuyaoOf } from '../src/core/zhaifa-wuyao/index.js';
import { SI_SHEN, BA_JIANG, SAN_HUO, SAN_YANG, cuiguanShenOf } from '../src/core/cuiguan-shen/index.js';
import { YING, yingOf } from '../src/core/moleying/index.js';
import { SANQI, sanqiOf } from '../src/core/sanqi/index.js';
import { YUEDE, yuedeOf } from '../src/core/yuede/index.js';
import { yuejiOf, YUEJI, YANGGONG } from '../src/core/yueji/index.js';
import { GAN_BAIJI, ZHI_BAIJI, baijiOf } from '../src/core/baiji/index.js';
import { SHENHAO, GUIKU, shenhaoOf } from '../src/core/shenhao/index.js';
import { RENSHEN_SHI, renshenShiOf } from '../src/core/renshen-shi/index.js';
import { TIANFAN, tianfanOf } from '../src/core/tianfan/index.js';
import { SI_LI, SI_JUE, siliOf } from '../src/core/sili/index.js';
import { BUSIANG, TANBING, tanbingOf } from '../src/core/tanbing/index.js';
import { SHI_WEN, yilongOf } from '../src/core/yilong/index.js';
import { ERSHISISHA, ershisishaOf } from '../src/core/ershisisha/index.js';
import { SHUN, NI } from '../src/core/shunni/index.js';
import { MIEMO, miemoOf } from '../src/core/miemo/index.js';
import { SHUIHEN, shuihenOf } from '../src/core/shuihen/index.js';
import { SHEN_RULES, yuguanShenOf } from '../src/core/yuguan-shen/index.js';
import { JIANCHU, jianchuBaijiOf } from '../src/core/jianchu-baiji/index.js';
import { SANYUAN_SHUI, sanyuanShuiOf } from '../src/core/yangzhai-sanyuan/index.js';
import { FU72, zhenfuOf } from '../src/core/zhenfu/index.js';
import { SHENGJIANG, JISHI, zhenfuGongOf } from '../src/core/zhenfu-gong/index.js';
import { TIANYI, tianyiOf } from '../src/core/tianyi/index.js';
import { TIAN_SHE, MU_CANG, TU_WANG, tiansheOf } from '../src/core/tianshe/index.js';
import { CHUYOU, HUANWEI, taisuiOf } from '../src/core/taisui/index.js';
import { TIAN_EN, YUE_EN, tianenOf } from '../src/core/tianen/index.js';
import { WANGXIANG, wangxiangOf } from '../src/core/wangxiang/index.js';
import { FANZHI, fanzhiOf } from '../src/core/fanzhi/index.js';
import { HUANGWU, SI_FEI, huangwuOf } from '../src/core/huangwu/index.js';
import { ZHAI_FANG, zhaiFangOf } from '../src/core/zhai-fangwei/index.js';
import { LIUYI, SANQI_RI, liuyiOf } from '../src/core/liuyi/index.js';
import { SANDE, sandeOf } from '../src/core/sande/index.js';
import { LUOWANG, luowangOf } from '../src/core/luowang/index.js';
import { JIAOZHAI, jiaozhaiOf } from '../src/core/jiaozhai/index.js';
import { WENCHANG, wenchangOf } from '../src/core/wenchang/index.js';
import { TAIJI, taijiOf } from '../src/core/taiji/index.js';
import { JINYU, jinyuOf } from '../src/core/jinyu/index.js';
import { TAOHUA, HONGYAN, taohuaOf, hongyanOf } from '../src/core/taohua/index.js';
import { GUCHEN, guchenOf } from '../src/core/guchen/index.js';
import { JIESHA, jieshaOf } from '../src/core/jiesha/index.js';
import { XIANG_CI, xiangciOf } from '../src/core/xiangci/index.js';
import { WUYUE, SIDU, wuyueOf } from '../src/core/wuyue/index.js';
import { SHANGWU, YANG_STEM, YIN_STEM, shangwuOf } from '../src/core/shangwu/index.js';
import { WUGUAN as SG_WUGUAN, wuguanOf as sgWuguanOf } from '../src/core/wuguan/index.js';
import { LIUE, liueOf } from '../src/core/liue/index.js';
import { SANTING, santingOf } from '../src/core/santing/index.js';
import { DAY8, DAY6, datouxiuOf } from '../src/core/datouxiu/index.js';
import { YUEKONG, yuekongOf } from '../src/core/yuekong/index.js';
import { YANG_GAN as GJ_YANG_GAN, BRANCHES as GJ_BRANCHES, goujiaoOf } from '../src/core/goujiao/index.js';
import { YIMA, yimaOf } from '../src/core/yima/index.js';
import { LUSHEN, lushenOf } from '../src/core/lushen/index.js';
import { MAOFA, JINYE, maofaOf } from '../src/core/tieguandao-maofa/index.js';
import { NVXIANG, nvxiangOf } from '../src/core/nvxiang/index.js';
import { NVGUIJIAN, nvguijianOf } from '../src/core/nvguijian/index.js';
import { NV_GUI, NV_YAO, NV_JIAN, nvshiOf } from '../src/core/nvshi/index.js';
import { PINJI, pinjiOf } from '../src/core/pinji/index.js';
import { HEZHI, hezhiOf } from '../src/core/tieguandao-hezhi/index.js';
import { NVXING, NVKU, nvxingkuOf } from '../src/core/nvxingku/index.js';
import { LIUZHUANG_WUXING, liuzhuangWuxingOf } from '../src/core/liuzhuang-wuxing/index.js';
import { WUGUAN_LZ, LIUFU_LZ, lzWuguanLiufuOf } from '../src/core/liuzhuang-wuguanliufu/index.js';
import { XIANGKE, xiangkeOf } from '../src/core/liuzhuang-xiangke/index.js';
import { YANGREN, yangrenOf } from '../src/core/yangren/index.js';
import { SHUZHU, SIZHU, shuzhuOf } from '../src/core/shuzhu/index.js';
import { ZAOZAO, MONTH_ZHI, zaozaoOf } from '../src/core/zaozao/index.js';
import { PINGJI, pingjiOf } from '../src/core/pingji/index.js';
import { SHANGLIANG, shangliangOf } from '../src/core/shangliang/index.js';
import { QIGONG, qigongOf } from '../src/core/qigong/index.js';
import { CHUFANG, chufangOf } from '../src/core/chufang/index.js';
import { CANGKU, XIUCANG, cangkuOf } from '../src/core/cangku/index.js';
import { ANCHUANG, anchuangOf } from '../src/core/anchuang/index.js';
import { ZAOCHUANG_JISU, zaochuangOf } from '../src/core/zaochuang/index.js';
import { HEZHANG, hezhangOf } from '../src/core/hezhang/index.js';
import { ANJING, anjingOf } from '../src/core/anjing/index.js';
import { ZAOQU, ZAOJIU_DAY, zaojiuOf } from '../src/core/zaojiu/index.js';
import { HEJIANG, hejiangOf } from '../src/core/hejiang/index.js';
import { MAIZHU, maizhuOf } from '../src/core/maizhu/index.js';
import { ZHUJUAN, zhujuanOf } from '../src/core/zhujuan/index.js';
import { JIQI, jiqiOf } from '../src/core/jiqi/index.js';
import { GAN_WUXING, ZHI_WUXING, ganzhiWuxingOf } from '../src/core/ganzhi-wuxing/index.js';
import { CHUANJING, XIUJING, chuanjingOf } from '../src/core/chuanjing/index.js';
import { KAIGOU, kaigouOf } from '../src/core/kaigou/index.js';
import { XIETU, xietuOf } from '../src/core/xietu/index.js';
import { ZUOCE, TIANLONG, DIYA, zuoceOf } from '../src/core/zuoce/index.js';
import { FAMU, famuOf } from '../src/core/famu/index.js';
import { JINGU, jinguOf } from '../src/core/jingu/index.js';
import { XIAYANG, xiayangOf } from '../src/core/xiayang/index.js';
import { ZAIHE, zaiheOf } from '../src/core/zaihe/index.js';
import { GEHE, geheOf } from '../src/core/gehe/index.js';
import { WU_YAO, wuyaoOf } from '../src/core/yangzhai/index.js';
import { taiyiBamenText, kanyuText, qizhengText, wuxingDayiText, jingfangText, huozhulinText, bingjianText, yanqinText, shanxiangText, suixingText, yuxiajiText, jinFuJingText, cuiguanText, renlunText, tianyuText, guibuText, qingnangText, xufuText, liurenJiangText, taiyiJingText, yuguanText, shenxiangText, qimenYuanText, liurenYuejiangText, liurenChangshengText, zhaijingText, renshenText, nayinText, zhaifaText, zhaifaFangweiText, sanyuanLongText, zhaifaXingText, yuxiajiRijiText, tiandeText, daozhangText, sijingText, rudiyanText, xingxinText, wulongText, yuzhaoText, zangshuText, shiguanText, liuzhuangText, tianyuanText, tieguandaoText, gongduText, shengqiText, yangzhaiText, zhoubiText, rigaoText, zhaifaWuyaoText, cuiguanShenText, moleyingText, sanqiText, yuedeText, yuejiText, baijiText, shenhaoText, renshenShiText, tianfanText, siliText, tanbingText, yilongText, ershisishaText, shunniText, miemoText, shuihenText, yuguanShenText, jianchuBaijiText, yangzhaiSanyuanText, zhenfuText, zhenfuGongText, tianyiText, tiansheText, taisuiText, tianenText, wangxiangText, fanzhiText, huangwuText, zhaiFangText, liuyiText, sandeText, luowangText, jiaozhaiText, wenchangText, taijiText, jinyuText, taohuaText, guchenText, jieshaText, xiangciText, wuyueText, shangwuText, shenxiangWuguanText } from '../src/core/features/render/extra.js';
import { analyze } from '../src/core/features/analyzer.js';

let pass = 0, fail = 0;
function eq(actual, expected, label) {
  const a = typeof actual === 'object' ? JSON.stringify(actual) : String(actual);
  const e = typeof expected === 'object' ? JSON.stringify(expected) : String(expected);
  if (a === e) pass += 1;
  else { fail += 1; console.error(`✗ ${label}: 期望 ${e}，实际 ${a}`); }
}
function ok(cond, label) { if (cond) pass += 1; else { fail += 1; console.error(`✗ ${label}`); } }

/* 太乙八门 */
const tb = taiyiBamenChart('乙', '酉');
eq([tb.palace, tb.door, tb.gua, tb.yinYang, tb.start], [3, '伤', '震', '阴', 4], '太乙八门 乙酉日 → 3宫伤门震（甲申旬阴遁起4宫；2026-12-31 第二十三辑按旬首校正）');
eq(tb.pathDoors, ['杜', '伤'], '太乙八门 路径门序');
eq(taiyiBamenChart('甲', '子').palace, 1, '甲子日阳卦起一宫');
eq(taiyiBamenChart('X', '子'), null, '非法天干返回 null');

/* 撼龙九星 */
eq(fengXing('贪狼').wx, '木', '贪狼属木');
eq(fengXing('贪狼').sanji, true, '贪狼为三吉');
eq(jiuXingShengKe('贪狼', '廉贞').relation, '生', '贪狼木生廉贞火');
eq(jiuXingShengKe('贪狼', '巨门').relation, '克', '贪狼木克巨门土');
eq(Object.keys(JIUXING).length, 9, '九星九种');

/* 七政四余 */
eq(liMingYuan('张'), { xuan: '张', wuxing: '月', zheng: '月', yuan: '偏垣' }, '张宿偏垣');
eq(liMingYuan('星').yuan, '正垣', '星宿正垣');
eq(siyuJiXiong(['月', '孛']).verdict, '四余孛独行，主贵', '孛独行主贵');
eq(siyuJiXiong(['计', '罗']).conflict, true, '计罗同见冲突');

/* 五行生成数 */
eq(wuxingShengChengOf('水'), { wx: '水', 生数: 1, 成数: 6, 方位: '北', 地支: '亥子', 天干: '壬癸' }, '水一六');
eq(wuxingShengChengOf('土').成数, 10, '土成数十');
eq(wuxingOfGan('乙'), '木', '乙木');
eq(wuxingOfZhi('酉'), '金', '酉金');
eq(wuxingOfGanzhi('乙酉'), { ganWx: '木', zhiWx: '金' }, '乙酉干支五行');

/* 京房八宫 */
eq(Object.keys(BAGONG).length, 8, '八宫');
eq(Object.values(BAGONG).flat().length, 64, '六十四卦');
eq(bagongOf('姤'), { gua: '姤', palace: '乾', generation: 1, generationName: '一世', 世: 1, 应: 4 }, '姤属乾宫一世');
eq(bagongOf('大有').generationName, '归魂', '大有归魂');
eq(bagongOf('师').palace, '坎', '师属坎宫');
eq(palaceOf('乾').length, 8, '乾宫八卦');

/* 火珠林卦身 */
eq(linesOf('姤').length, 6, '姤六爻');
eq(guashenOf(1, false), '午', '阴世初爻卦身午');
eq(guashenOf(3, true), '寅', '阳世三爻卦身寅');
eq(guashenOfGua('姤').卦身, '午', '姤卦身午');
eq(guashenOfGua('乾').卦身, '巳', '乾上世阳卦身巳');
eq(guashenOf(0, true), null, '非法爻位返回 null');

/* 冰鉴五行 */
eq(bingjianHe('金', '火').type, '逆合', '金形带火逆合');
eq(bingjianHe('木', '火').type, '顺合', '木形带火顺合');
eq(bingjianHe('火', '金').type, '逆合反例', '火形带金反例');
eq(bingjianHe('土', '木').type, '杂格', '未列组合为杂格');

/* 演禽 */
eq(YANQIN_28.length, 28, '二十八宿禽星表');
eq(yanqinOfXiu('角').名, '角木蛟', '角木蛟');
eq(YANQIN_36.子.join(''), '鼠蝠燕', '子支三禽');
eq(Object.keys(YANQIN_36).length, 12, '十二支三十六禽');

/* 二十四山兼向 */
eq(Object.keys(SHAN_XIANG).length, 48, '四十八山向');
eq(shanxiangOf('壬', '子').startsWith('主子孙富贵'), true, '壬山兼子断语');
eq(shanxiangOf('子山兼癸') !== null, true, '支持「子山兼癸」写法');

/* 岁星纪年 */
eq(suixingOfBranch('酉'), { zhi: '酉', ming: '作噩', su: '轸' }, '酉岁作噩·轸');
eq(suixingOfBranch('寅').ming, '摄提格', '寅岁摄提格');
eq(suixingOfBranch('丑').ming, '赤奋若', '丑岁赤奋若');

/* 玉匣记日辰 */
eq(fuduanOf('子'), '虚星', '子日虚星');
eq(fuduanOf('亥'), '壁星', '亥日壁星');
eq(shiERiOf('甲辰'), true, '甲辰为十恶日');
eq(shiERiOf('甲子'), false, '甲子非十恶日');
eq(shiEDaBaiOf('甲', 3, '戊戌').hit, true, '甲年三月戊戌为十恶大败');
eq(shiEDaBaiOf('甲', 4, '戊戌').hit, false, '甲年四月戊戌非十恶大败');

/* 金符经九星与催官 */
eq(jinFuJingOf(1, 0).star, '妖星', '四孟甲子起妖星');
eq(jinFuJingOf(2, 0).star, '惑星', '四仲甲子起惑星');
eq(jinFuJingOf(3, 0).star, '禾刀', '四季甲子起禾刀');
eq(jinFuJingOf(1, 3).star, '煞贡', '四孟丁卯煞贡');
eq(cuiguanOf('震').kind, '三吉', '震为三吉');
eq(cuiguanOf('巽').kind, '六秀', '巽为六秀');
eq(cuiguanOf('子').kind, '常山', '子为常山');
eq(SAN_JI.length + LIU_XIU.length, 9, '三吉六秀共九山');

/* 人伦大统赋五官六府 */
eq(WUGUAN.length, 5, '五官五项');
eq(LIUFU.length, 3, '六府三对');
ok(wuguanText().includes('监察官'), '五官分司含监察官');

/* 天玉经三卦 */
eq(tianyuOf('寅').gua, '江东', '寅属江东卦');
eq(tianyuOf('申').gua, '江西', '申属江西卦');
eq(tianyuOf('午').gua, '南北', '午属南北卦');
eq(Object.values(SAN_GUA).flat().length, 24, '三卦二十四龙');

/* 龟卜六属 */
eq(Object.keys(GUIBU).length, 6, '六龟');
eq(guibuOf('东').属, '果属', '东龟果属');
eq(guibuOf('天').色, '玄', '天龟玄色');

/* 青囊奥语 */
eq(qingnangOf('坤').star, '巨门', '坤壬乙巨门');
eq(qingnangOf('辰').star, '武曲', '巽辰亥武曲');
eq(qingnangOf('申').star, '贪狼', '甲癸申贪狼');
eq(Object.values(QINGNANG).flat().length, 12, '四组十二山');

/* 许负相法 */
eq(XUFU_SECTIONS.length, 16, '许负相法十六篇');
eq(xufuOf('目').title, '相目篇第一', '目篇');
eq(xufuOf('声').title, '听声篇第十六', '听声篇');
eq(xufuOf('手').title, '相手篇第十一', '手篇');

/* 六壬十二天将 */
eq(JIANG_ORDER.length, 12, '十二天将');
eq(jiangOf('螣蛇').干, '丁', '螣蛇丁巳');
eq(jiangOf('青龙').五行, '木', '青龙木');
eq(jiangOf('天空').支, '戌', '天空戌');

/* 太乙金镜 */
eq(taiyiJinianOfYear(724), 1937281, '开元十二年甲子积年锚点');
eq(taiyiPalaceOfYear(2005).palace, 4, '2005 年太乙在四宫');
eq(taiyiPalaceOfYear(2005).yearsIn, 1, '2005 入宫一年');
eq(TAIYI_PALACES.join(''), '12346789', '八宫不游中五');

/* 玉管照神五行形 */
eq(yuguanOf('木').形, '瘦', '木形瘦');
eq(yuguanOf('火').得, '兵机大', '火得火兵机大');
eq(Object.keys(YUGUAN_WUXING).length, 5, '五行形五条');

/* 神相全编六府 */
eq(SHEN_LIUFU.length, 3, '神相六府三府');
eq(shenLiufuOf('天府').主, '初年运', '天府主初年');
eq(shenLiufuOf('地府').部位, '地角边腮', '地府部位');

/* 奇门三元 */
eq(qimenYuanOf(0).yuan, '上元', '甲子上元');
eq(qimenYuanOf(5).yuan, '中元', '己巳中元');
eq(qimenYuanOf(10).yuan, '下元', '甲戌下元');
eq(qimenYuanOf(15).yuan, '上元', '己卯上元');

/* 六壬十二月将 */
eq(YUEJIANG.length, 12, '十二月将');
eq(yuejiangOf('登明').支, '亥', '登明亥');
eq(yuejiangOf('午').将, '胜光', '午为胜光');

/* 六壬长生 */
eq(changshengOf('甲').长生, '亥', '甲长生亥');
eq(changshengOf('乙').长生, '午', '乙长生午');
eq(changshengOf('乙').行, '逆', '阴干逆行');
eq(changshengOf('水').长生, '申', '水长生申');
eq(Object.keys(GAN_CHANGSHENG).length, 10, '十干长生');
eq(Object.keys(WUXING_CHANGSHENG).length, 5, '五行长生');

/* 宅经五虚五实 */
eq(WUXU.length, 5, '五虚');
eq(WUSHI.length, 5, '五实');
eq(zhaijingOf('虚').类, '五虚', '虚类');

/* 人神所在 */
eq(Object.keys(RENSHEN_GAN).length, 10, '日干人神十表');
eq(Object.keys(RENSHEN_ZHI).length, 12, '日支人神十二表');
eq(renshenOf('甲', '子').干, '头', '甲日人神头');
eq(renshenOf('甲', '子').支, '目', '子日人神目');

/* 纳音 */
eq(NAYIN_60.length, 30, '三十纳音');
eq(nayinOf('甲子').nayin, '海中金', '甲子乙丑海中金');
eq(nayinOf('乙丑').nayin, '海中金', '乙丑同组海中金');
eq(nayinOf('丙寅').nayin, '炉中火', '丙寅炉中火');
eq(nayinOf('癸亥').nayin, '大海水', '癸亥大海水');

/* 宅法举隅相局 */
eq(JU_BY_WATER['南'], '坎局', '水在南为坎局');
eq(juOf('东南').局, '乾局', '水在东南为乾局');
eq(juOf('四面').局, '中宫局', '四面为中宫局');
eq(Object.keys(JU_BY_WATER).length, 9, '九局');

/* 宅法举隅方位 */
eq(fangweiOf('壬').卦, '坎', '壬属坎');
eq(fangweiOf('壬').星, '一白', '坎一白');
eq(Object.values(SHAN_GUA).flat().length, 24, '二十四山');
eq(Object.keys(GUA_STAR).length, 9, '九星');

/* 地理古镜歌三元龙 */
eq(sanyuanLongOf('子').元, '天元', '子午卯酉天元');
eq(sanyuanLongOf('辰').元, '地元', '辰戌丑未地元');
eq(sanyuanLongOf('寅').元, '人元', '寅申巳亥人元');
eq(Object.values(SANYUAN_LONG).flat().length, 12, '十二支');

/* 宅法举隅相形 */
eq(ZHAI_YI.length, 7, '相形宜七条');
eq(ZHAI_XIONG.length, 5, '五凶式');
eq(xingOf('推车').形.includes('厢房'), true, '推车形');
eq(xingOf('金星卷翅').名, '金星卷翅', '金星卷翅');

/* 玉匣日忌 */
eq(HUOXING.孟.length, 7, '火星日孟月七条');
eq(CHANGDUAN[8].length, 4, '八月长短星四条');
eq(JIUTUGUI.length, 9, '九土鬼九日');
eq(SHANGSHUO.甲, '癸亥', '甲年上朔癸亥');
eq(yuxiajiRijiOf(1, 7, '乙丑', '甲').火星日, true, '正月乙丑火星日');
eq(yuxiajiRijiOf(1, 7, '乙丑', '甲').长短星日, true, '正月七长短星');

/* 玉照天德 */
eq(TIANDE_MONTH[1], '丁', '正月天德丁');
eq(tiandeOfMonth(5).de, '乾', '五月天德乾');
eq(tiandeOfMonth(6).he, '己', '六月甲天德合己');
eq(Object.keys(TIANDE_MONTH).length, 12, '十二月天德');

/* 葬法倒杖 */
eq(DAOZHANG.length, 11, '倒杖存十一法');
eq(daozhangOf('顺杖').名, '顺杖', '顺杖');
eq(daozhangOf('逆杖').名, '逆杖', '逆杖');

/* 青囊序四经五行 */
eq(sijingOf('子').五行, '金', '子寅辰乾丙乙金');
eq(sijingOf('午').五行, '木', '午申戌坤壬辛木');
eq(sijingOf('卯').五行, '水', '卯巳丑庚艮丁水');
eq(sijingOf('酉').五行, '火', '酉亥未巽甲癸火');
eq(Object.values(SIJING).flat().length, 24, '二十四山');

/* 入地眼阴阳配向 */
eq(SHUI_XIANG.length, 8, '八路水向');
eq(xiangOfShui('坤').向, '乾', '坤水乾向');
eq(xiangOfShui('艮').向, '酉', '艮水酉向');

/* 地理醒心录龙虎十格 */
eq(JI_GE.length, 10, '十吉格');
eq(XIONG_GE.length, 10, '十凶格');
eq(geOf('降伏').类, '十吉格', '降伏属吉');
eq(geOf('推车').类, '十凶格', '推车属凶');

/* 入地眼五龙 */
eq(Object.keys(WULONG).length, 5, '五龙');
eq(wulongOf('亥').左, '乾', '亥龙左乾');
eq(wulongOf('卯').右, '乙', '卯龙右乙');

/* 玉照四阳阴覆 */
eq(yinyangOf('甲丙戊庚').格, '四阳俱立', '四阳俱立');
eq(yinyangOf('乙丁己辛').格, '阴覆全逢', '阴覆全逢');
eq(yinyangOf('甲丙戊己').格, '阳多阴少', '三阳一阴');
eq(YANG_GAN.length + YIN_GAN.length, 10, '十干阴阳');

/* 葬书四势五害 */
eq(SI_SHI.length, 4, '四势');
eq(WU_HAI.length, 5, '五害');
eq(SI_SHOU.玄武, '垂头', '玄武垂头');
eq(zangshuOf('朱雀').吉形, '翔舞', '朱雀翔舞');

/* 神相全编十观 */
eq(SHIGUAN.length, 9, '节录存九观');
eq(shiguanOf('6').名, '取五官六府', '第六观');
eq(shiguanOf('取威仪').序, 1, '第一观');

/* 柳庄五行贵贱 */
eq(WUXING_PARTS.左耳, '金', '左耳金星');
eq(WUXING_PARTS.鼻, '土', '鼻土');
eq(LZ_WUGUAN.眼, '监察官', '眼为监察官');
eq(LZ_LIUFU.上二府, '天仓', '上二府天仓');

/* 天元五歌三元方位 */
eq(tianyuanOf('离').元, '上元', '离为上元');
eq(tianyuanOf('乾').元, '下元', '乾为下元');
eq(Object.values(SANYUAN_FANG).flat().length, 8, '上元下元八方位');

/* 神相铁关刀相气三才 */
eq(SANCAI.天, '额至眉', '天额至眉');
eq(sancaiOf('人').部位, '眉至准', '人眉至准');
eq(QI_SE.length, 2, '气色二条');

/* 公笃相法痣相 */
eq(MOLES_GOOD.length, 6, '吉痣六位');
eq(MOLES_BAD.length, 3, '凶痣三类');
eq(gongduOf('结喉').类, '凶痣', '结喉凶');
eq(MOLE_TYPES.记, '红而平者', '记形');

/* 玉照生气 */
eq(SHENGQI.卯, '亥', '亥卯未生气亥');
eq(shengqiOf('申').生气, '申', '申子辰生气申');
eq(shengqiOf('丑').生气, '巳', '巳酉丑生气巳');
eq(shengqiOf('戌').生气, '寅', '寅午戌生气寅');

/* 阳宅指南五要诀 */
eq(WU_YAO.length, 5, '五要诀');
eq(wuyaoOf('三').名, '看生向', '第三看生向');
eq(wuyaoOf('开门引路').序, 5, '第五开门引路');

/* 周髀勾股 */
eq(gouguOf(3, 4).弦, 5, '勾三股四弦五');
eq(gouguOf(6, 8).弦, 10, '勾六股八弦十');
eq(GOUGU_EXAMPLES.length, 2, '原文两例');

/* 周髀日高术 */
const rg = rigaoOf();
eq(rg.日下里, 60000, '日下六万里');
eq(rg.日高里, 80000, '日高八万里');
eq(rg.邪至日里, 100000, '邪至日十万里');
eq(rg.日径里, 1250, '日径千二百五十里');

/* 宅法五要 */
eq(ZHAI_WU_YAO.length, 5, '五要');
eq(zhaiWuyaoOf('门').序, 2, '门为第二');
eq(zhaiWuyaoOf('隅空').序, 5, '隅空第五');

/* 催官四神八将 */
eq(SI_SHEN.length, 4, '四神');
eq(BA_JIANG.length, 8, '八将');
eq(cuiguanShenOf('午').名, '天官火', '午天官火');
eq(SAN_YANG.includes('巽'), true, '三阳含巽');

/* 公笃痣应 */
eq(Object.keys(YING).length, 11, '痣应十一部位');
eq(yingOf('额').相应, '膝上、胸面前', '额应膝上胸面前');
eq(yingOf('印堂').相应, '心窝前', '印堂应心窝前');

/* 三命通会三奇 */
eq(sanqiOf('甲戊庚乙').类, '天上三奇', '甲戊庚天上三奇');
eq(sanqiOf('乙丙丁').类, '地下三奇', '乙丙丁地下三奇');
eq(sanqiOf('壬癸辛').类, '人中三奇', '壬癸辛人中三奇');
eq(SANQI.length, 3, '三奇三组');

/* 三命月德 */
eq(YUEDE.午, '丙', '寅午戌月德丙');
eq(yuedeOf('子').月德, '壬', '申子辰月德壬');
eq(yuedeOf('卯').月德, '甲', '亥卯未月德甲');
eq(yuedeOf('酉').月德, '庚', '巳酉丑月德庚');

/* 玉匣月忌 */
eq(YUEJI.length, 3, '月忌三日');
eq(yuejiOf(1, 13).杨公忌日, true, '正月十三杨公忌');
eq(yuejiOf(1, 5).月忌日, true, '初五月忌');
eq(yuejiOf(2, 11).杨公忌日, true, '二月十一杨公忌');
eq(Object.keys(YANGGONG).length, 12, '杨公忌十二月');

/* 彭祖百忌 */
eq(Object.keys(GAN_BAIJI).length, 10, '十干百忌');
eq(Object.keys(ZHI_BAIJI).length, 12, '十二支百忌');
eq(baijiOf('甲', '子').干忌[0], '不开仓', '甲不开仓');
eq(baijiOf('甲', '子').支忌[0], '不问卜', '子不问卜');

/* 神号鬼哭 */
eq(Object.keys(SHENHAO).length, 12, '神号十二月');
eq(Object.keys(GUIKU).length, 12, '鬼哭十二月');
eq(shenhaoOf(1, '戌').神号日, true, '正月戌日神号');
eq(shenhaoOf(1, '未').鬼哭日, true, '正月未日鬼哭');

/* 人神所在时 */
eq(Object.keys(RENSHEN_SHI).length, 12, '十二时人神');
eq(renshenShiOf('子').部位, '踝', '子时踝');
eq(renshenShiOf('午').部位, '胸肋', '午时胸肋');

/* 天翻地覆时 */
eq(TIANFAN[1].join(''), '巳亥', '正月巳亥');
eq(TIANFAN[5].join(''), '丑卯', '五月丑卯');
eq(tianfanOf(5, '卯').命中, true, '五月卯时命中');
eq(tianfanOf(5, '子').命中, false, '五月子时不中');

/* 四离四绝 */
eq(SI_LI.length, 4, '四离');
eq(SI_JUE.length, 4, '四绝');
eq(siliOf(2005, 6, 9).四离, null, '2005-06-09 非四离四绝');

/* 探病与四不详 */
eq(BUSIANG.length, 5, '四不详五日');
eq(TANBING.length, 6, '探病六日');
eq(tanbingOf(4, '甲子').四不详日, true, '初四为四不详');
eq(tanbingOf(3, '壬寅').探病忌日, true, '壬寅为探病忌');

/* 疑龙十问 */
eq(SHI_WEN.length, 10, '十问');
eq(yilongOf('六').问, '主客山疑龙如何', '六问主客山');
eq(yilongOf('博换').序, 10, '十问博换');

/* 二十四砂 */
eq(ERSHISISHA.length, 24, '二十四砂');
eq(ershisishaOf('担伞').名, '担伞', '担伞');
eq(ershisishaOf('牵弓').名, '牵弓', '牵弓去重');

/* 四顺四逆 */
eq(SHUN.建, '宜行', '建宜行');
eq(NI.申, '不行', '申不行');
eq(Object.keys(SHUN).length + Object.keys(NI).length, 8, '四顺四逆八目');

/* 灭没日 */
eq(MIEMO.春, '氐', '春氐');
eq(MIEMO.秋, '奎', '秋奎');
eq(miemoOf('冬').宿, '危', '冬危');

/* 水痕日 */
eq(SHUIHEN.大月.length, 6, '大月六日');
eq(SHUIHEN.小月.length, 4, '小月四日');
eq(shuihenOf('大月', 1).命中, true, '大月初一');
eq(shuihenOf('小月', 26).命中, true, '小月二十六');

/* 玉管相神 */
eq(SHEN_RULES.length, 4, '相神四目');
eq(yuguanShenOf('深浅').名, '深浅', '深浅');
eq(yuguanShenOf('近远').诀.includes('近观'), true, '近远');

/* 建除百忌 */
eq(Object.keys(JIANCHU).length, 12, '十二建除');
eq(jianchuBaijiOf('建').宜忌, '宜出行，不可开仓', '建宜出行');
eq(jianchuBaijiOf('闭').宜忌.includes('只许安康'), true, '闭只许安康');

/* 阳宅三元水方 */
eq(SANYUAN_SHUI.上元.方, '东北', '上元东北');
eq(SANYUAN_SHUI.下元.卦, '坤', '下元坤');
eq(sanyuanShuiOf('中元').方, '中宫', '中元中宫');

/* 镇宅灵符七十二道 */
eq(FU72.length, 72, '七十二道符目');
eq(zhenfuOf(1).符目.includes('斩火光'), true, '第一道符目');
eq(zhenfuOf(73), null, '越界为空');

/* 镇宅供养 */
eq(SHENGJIANG.length, 13, '圣降日');
eq(JISHI.length, 12, '忌食');
eq(zhenfuGongOf('七月初七').日, '七月初七', '七月初七');

/* 天乙贵人 */
eq(TIANYI.甲.join(''), '丑未', '甲戊庚牛羊');
eq(tianyiOf('辛').贵人.join(''), '午寅', '六辛逢马虎');
eq(TIANYI.丙.join(''), '亥酉', '丙丁猪鸡位');

/* 天赦母仓 */
eq(TIAN_SHE.春, '戊寅', '春戊寅');
eq(MU_CANG.秋.length, 4, '秋母仓四支');
eq(tiansheOf('冬').母仓, '申、酉', '冬母仓申酉');
eq(TU_WANG.length, 2, '土王用事后巳午');

/* 太岁出游 */
eq(CHUYOU.东, '甲子', '甲子东游');
eq(HUANWEI.北, '丁巳', '丁巳还位');
eq(taisuiOf('中').出游, '戊子', '戊子中宫');

/* 天恩月恩 */
eq(TIAN_EN.length, 15, '天恩十五日');
eq(YUE_EN[1], '丙', '正月月恩丙');
eq(tianenOf(12).月恩, '辛', '十二月月恩辛');

/* 用日旺相 */
eq(WANGXIANG.春.旺, '木', '春木旺');
eq(wangxiangOf('夏').相, '土', '夏土相');
eq(wangxiangOf('冬').死, '火', '冬火死');
eq(wangxiangOf('四季').旺, '土', '四季土旺');

/* 反支日 */
eq(FANZHI.子, 6, '初一子初六反支');
eq(fanzhiOf('午').反支日, 3, '初一午初三反支');
eq(fanzhiOf('亥').反支日, 1, '初一亥本日反支');

/* 四废荒芜 */
eq(HUANGWU.春.join(''), '巳酉丑', '春荒芜巳酉丑');
eq(SI_FEI.夏, '子', '夏四废子');
eq(huangwuOf('冬').荒芜.length, 3, '冬荒芜三支');

/* 宅经方位 */
eq(ZHAI_FANG.乾, '天门', '乾天门');
eq(Object.keys(ZHAI_FANG).length, 24, '二十四方位');
eq(zhaiFangOf('乾').名, '天门', '乾天门查找');

/* 六仪三奇 */
eq(LIUYI.length, 6, '六仪');
eq(SANQI_RI.length, 3, '三奇');
eq(liuyiOf('乙').类, '三奇', '乙为三奇');
eq(liuyiOf('戊').类, '六仪', '戊为六仪');

/* 三德相合 */
eq(SANDE.length, 5, '五合');
eq(sandeOf('甲').合, '己', '甲己合');
eq(sandeOf('癸').合, '戊', '戊癸合');

/* 天罗地网 */
eq(LUOWANG.火命, '天罗（戌亥）', '火命天罗');
eq(luowangOf('水土命').罗网, '地网（辰巳）', '水土命地网');
eq(luowangOf('金木命').罗网, '无', '金木命无');

/* 醮宅五方 */
eq(JIAOZHAI.东.数, 8, '东方八数');
eq(JIAOZHAI.南.谷, '黍', '南方黍');
eq(jiaozhaiOf('中').龙, '黄龙', '中方黄龙');

/* 文昌贵人 */
eq(WENCHANG.甲, '巳', '甲文昌巳');
eq(wenchangOf('癸').文昌, '丑', '癸文昌丑');
eq(wenchangOf('丙').文昌, '戌', '丙文昌戌');

/* 太极贵人 */
eq(TAIJI.甲.join(''), '子午', '甲乙子午');
eq(TAIJI.戊.length, 5, '戊己五支');
eq(taijiOf('癸').贵人.join(''), '申巳', '壬癸申巳');

/* 金舆 */
eq(JINYU.甲, '辰', '甲金舆辰');
eq(jinyuOf('癸').金舆, '寅', '癸金舆寅');
eq(JINYU.丙, '未', '丙金舆未');

/* 桃花红艳 */
eq(taohuaOf('亥').桃花, '子', '亥卯未桃花子');
eq(hongyanOf('甲').红艳, '午', '甲红艳午');
eq(Object.keys(TAOHUA).length, 12, '十二支桃花');
eq(Object.keys(HONGYAN).length, 10, '十干红艳');

/* 孤辰寡宿 */
eq(guchenOf('子').孤辰, '寅', '亥子丑孤辰寅');
eq(guchenOf('卯').寡宿, '丑', '寅卯辰寡宿丑');
eq(guchenOf('午').寡宿, '辰', '巳午未寡宿辰');
eq(guchenOf('酉').孤辰, '亥', '申酉戌孤辰亥');

/* 劫煞亡神 */
eq(jieshaOf('申').劫煞, '巳', '申子辰劫煞巳');
eq(jieshaOf('寅').亡神, '巳', '寅午戌亡神巳');
eq(jieshaOf('酉').劫煞, '寅', '巳酉丑劫煞寅');
eq(jieshaOf('卯').亡神, '寅', '亥卯未亡神寅');

/* 相法次序 */
eq(XIANG_CI.length, 25, '相法二十五条');
eq(xiangciOf('先观骨格'), '先观骨格', '先观骨格');
eq(xiangciOf('心田').includes('心田'), true, '心田条目');

/* 五岳四渎 */
eq(WUYUE.左颧, '泰岳', '左颧泰岳');
eq(SIDU.鼻, '汉', '鼻为汉');
eq(wuyueOf('左颧').名, '泰岳', '五岳查找');

/* 上兀下兀 */
eq(SHANGWU.上兀, '巽', '上兀巽');
eq(SHANGWU.下兀, '坤', '下兀坤');
eq(shangwuOf('甲').正月起, '乾', '甲阳正月起乾');
eq(shangwuOf('乙').正月起, '巽', '乙阴正月起巽');

/* 五官 */
eq(SG_WUGUAN.眉, '保寿官', '眉保寿官');
eq(sgWuguanOf('眼').名, '监察官', '眼监察官');
eq(Object.keys(SG_WUGUAN).length, 5, '五官五个');

/* 六厄 */
eq(LIUE.申子辰, '卯', '申子辰厄卯');
eq(liueOf('寅').六厄, '酉', '寅午戌厄酉');
eq(liueOf('巳').六厄, '子', '巳酉丑厄子');

/* 三停 */
eq(SANTING.上停, '额门', '上停额门');
eq(santingOf('中停').部, '准头', '中停准头');
eq(santingOf('下停').部, '地角', '下停地角');

/* 大偷修日 */
eq(DAY8.length, 8, '八日');
eq(DAY6.length, 6, '六日');
eq(datouxiuOf('壬子').八日, true, '壬子八日');
eq(datouxiuOf('丙辰').六日, true, '丙辰六日');

/* 月空 */
eq(YUEKONG.寅午戌, '壬', '寅午戌月空壬');
eq(yuekongOf('卯').月空, '庚', '亥卯未月空庚');
eq(yuekongOf('酉').月空, '甲', '巳酉丑月空甲');

/* 勾绞 */
eq(goujiaoOf('甲', '子', '男').勾, '卯', '阳男甲子勾卯');
eq(goujiaoOf('甲', '子', '男').绞, '酉', '阳男甲子绞酉');
eq(goujiaoOf('甲', '子', '女').勾, '酉', '阳女甲子勾酉');
eq(goujiaoOf('乙', '丑', '男').勾, '戌', '阴男乙丑勾戌');

/* 驿马 */
eq(YIMA.申子辰, '寅', '申子辰驿马寅');
eq(yimaOf('寅').驿马, '申', '寅午戌驿马申');
eq(yimaOf('亥').驿马, '巳', '亥卯未驿马巳');

/* 禄神 */
eq(LUSHEN.甲, '寅', '甲禄寅');
eq(lushenOf('癸').禄, '子', '癸禄子');
eq(lushenOf('丙').禄, '巳', '丙禄巳');

/* 毛发所属 */
eq(MAOFA.发, '心', '发属心');
eq(maofaOf('须').属, '肾', '须属肾');
eq(JINYE.汗, '心', '汗属心');

/* 女相十二则 */
eq(NVXIANG.length, 12, '女相十二则');
eq(nvxiangOf('山林破痕').includes('中岳圆厚'), true, '女相山林破痕');

/* 女相贵中贱 */
eq(NVGUIJIAN.length, 10, '贵中贱十则');
eq(nvguijianOf('皮肤粗燥').includes('五官端正'), true, '贵中贱皮肤粗燥');

/* 女相十贵十夭十贱 */
eq(NV_GUI.length, 10, '十贵');
eq(NV_YAO.length, 10, '十夭');
eq(NV_JIAN.length, 10, '十贱');
eq(nvshiOf('十贵').类, '十贵', '十贵组');
eq(nvshiOf('十夭').条[0].includes('器量'), true, '十夭首条');

/* 相法十品 */
eq(PINJI.length, 10, '相法十品');
eq(pinjiOf('仙佛'), '一品仙佛格', '一品仙佛格');

/* 铁关刀何知章 */
eq(HEZHI.length, 49, '何知章四十九则');
eq(hezhiOf('水中丧'), HEZHI[0], '何知水中丧');

/* 女相三十六刑二十四苦 */
eq(NVXING.length, 36, '三十六刑');
eq(NVKU.length, 24, '二十四苦');
eq(nvxingkuOf('三十六刑').类, '三十六刑', '三十六刑组');
eq(nvxingkuOf('二十四苦').条[0], '眉淡如无', '二十四苦首条');

/* 柳庄五行 */
eq(LIUZHUANG_WUXING.左耳, '金', '左耳金');
eq(liuzhuangWuxingOf('鼻').行, '土', '鼻土');
eq(liuzhuangWuxingOf('口').行, '水', '口水');

/* 柳庄五官六府 */
eq(WUGUAN_LZ.眉, '保寿官', '眉保寿官');
eq(LIUFU_LZ.天仓, '上二府', '天仓上二府');
eq(lzWuguanLiufuOf('地库').名, '下二府', '地库下二府');

/* 柳庄相克 */
eq(XIANGKE.length, 3, '三组相克');
eq(xiangkeOf('火克金').相, '额高耳反', '火克金额高耳反');
eq(xiangkeOf('鼻大口小').克, '土克水', '鼻大口小土克水');

/* 羊刃飞刃 */
eq(YANGREN.甲, '卯', '甲羊刃卯');
eq(yangrenOf('甲').飞刃, '酉', '甲飞刃酉');
eq(yangrenOf('癸').羊刃, '丑', '癸羊刃丑');

/* 竖柱吉日 */
eq(SHUZHU.length, 4, '竖柱四日');
eq(SIZHU.join(''), '寅申巳亥', '四柱日支');
eq(shuzhuOf('丙寅').吉日, true, '丙寅竖柱吉日');

/* 作灶吉日 */
eq(ZAOZAO.length, 18, '作灶十八日');
eq(zaozaoOf(1, '戌').合, true, '正月戌合');
eq(zaozaoOf(12, '亥').合, true, '十二月亥合');

/* 平基吉日 */
eq(PINGJI.length, 20, '平基二十日');
eq(pingjiOf('甲子').吉日, true, '甲子平基');
eq(pingjiOf('甲午').吉日, false, '甲午非平基');

/* 上梁吉日 */
eq(SHANGLIANG.length, 36, '上梁三十六日');
eq(shangliangOf('甲子').吉日, true, '甲子上梁');
eq(shangliangOf('甲辰').吉日, false, '甲辰非上梁');

/* 起工架马 */
eq(QIGONG.length, 23, '起工架马二十三日');
eq(qigongOf('己巳').吉日, true, '己巳起工');
eq(qigongOf('甲子').吉日, false, '甲子非起工');

/* 修作厨房 */
eq(CHUFANG.length, 12, '修作厨房十二日');
eq(chufangOf('丙寅').吉日, true, '丙寅修作厨房');
eq(chufangOf('甲子').吉日, false, '甲子非修作厨房');

/* 造仓库 */
eq(CANGKU.春.length, 3, '春造仓三');
eq(cangkuOf('冬').造仓.length, 6, '冬造仓六');
eq(XIUCANG.length, 7, '修仓七日');

/* 安床吉日 */
eq(ANCHUANG.length, 34, '安床三十四日');
eq(anchuangOf('甲子').吉日, true, '甲子安床');
eq(anchuangOf('甲午').吉日, false, '甲午非安床');

/* 造床忌宿 */
eq(ZAOCHUANG_JISU.length, 7, '造床七忌宿');
eq(zaochuangOf('心').忌, true, '心忌宿');
eq(zaochuangOf('心').宿, '心', '心宿');

/* 合帐裁衣 */
eq(HEZHANG.length, 32, '合帐裁衣三十二日');
eq(hezhangOf('甲子').吉日, true, '甲子合帐裁衣');
eq(hezhangOf('甲午').吉日, true, '甲午合帐裁衣');

/* 安机经络 */
eq(ANJING.length, 29, '安机经络二十九日');
eq(anjingOf('甲子').吉日, true, '甲子安机经络');
eq(anjingOf('癸亥').吉日, false, '癸亥非安机经络');

/* 造曲造酒 */
eq(ZAOQU.length, 3, '造曲三日');
eq(ZAOJIU_DAY.length, 5, '造酒五日');
eq(zaojiuOf('辛未').造曲, true, '辛未造曲');
eq(zaojiuOf('丁卯').造酒, true, '丁卯造酒');

/* 合酱吉日 */
eq(HEJIANG.length, 5, '合酱五日');
eq(hejiangOf('丙寅').吉日, true, '丙寅合酱');
eq(hejiangOf('甲子').吉日, false, '甲子非合酱');

/* 买猪吉日 */
eq(MAIZHU.length, 9, '买猪九日');
eq(maizhuOf('甲子').吉日, true, '甲子买猪');
eq(maizhuOf('辛亥').出猪凶, true, '辛亥不出猪');

/* 作猪圈 */
eq(ZHUJUAN.length, 17, '作猪圈十七日');
eq(zhujuanOf('甲子').吉日, true, '甲子作猪圈');
eq(zhujuanOf('甲子').修圈, true, '甲子修圈');
eq(zhujuanOf('甲午').吉日, true, '甲午作猪圈');

/* 作鸡鹅鸭栖 */
eq(JIQI.length, 20, '鸡鹅鸭栖二十日');
eq(jiqiOf('乙丑').吉日, true, '乙丑鸡栖');
eq(jiqiOf('甲子').吉日, false, '甲子非鸡栖');

/* 干支五行 */
eq(GAN_WUXING.甲, '木', '甲木');
eq(ZHI_WUXING.子, '水', '子水');
eq(ganzhiWuxingOf('丙').行, '火', '丙火');
eq(ganzhiWuxingOf('午').行, '火', '午火');

/* 穿井修井 */
eq(CHUANJING.length, 10, '穿井十日');
eq(XIUJING.length, 7, '修井七日');
eq(chuanjingOf('甲子').穿井, true, '甲子穿井');
eq(chuanjingOf('庚子').修井, true, '庚子修井');

/* 开沟吉日 */
eq(KAIGOU.length, 7, '开沟七日');
eq(kaigouOf('甲子').吉日, true, '甲子开沟');
eq(kaigouOf('甲午').吉日, false, '甲午非开沟');

/* 谢土吉日 */
eq(XIETU.length, 8, '谢土八日');
eq(xietuOf('庚午').吉日, true, '庚午谢土');
eq(xietuOf('甲子').吉日, false, '甲子非谢土');

/* 作厕吉日 */
eq(ZUOCE.length, 18, '作厕十八日');
eq(TIANLONG.length, 3, '天聋三日');
eq(DIYA.length, 11, '地哑十一日');
eq(zuoceOf('甲子').吉日, true, '甲子作厕');
eq(zuoceOf('庚子').天聋, true, '庚子天聋');
eq(zuoceOf('乙丑').地哑, true, '乙丑地哑');

/* 入山伐木 */
eq(FAMU.length, 25, '入山伐木二十五日');
eq(famuOf('己巳').吉日, true, '己巳伐木');
eq(famuOf('甲子').吉日, false, '甲子非伐木');

/* 浸谷吉日 */
eq(JINGU.length, 6, '浸谷六日');
eq(jinguOf('甲戌').吉日, true, '甲戌浸谷');
eq(jinguOf('甲子').吉日, false, '甲子非浸谷');

/* 下秧吉日 */
eq(XIAYANG.length, 12, '下秧十二日');
eq(xiayangOf('辛未').吉日, true, '辛未下秧');
eq(xiayangOf('甲子').吉日, false, '甲子非下秧');

/* 栽禾吉日 */
eq(ZAIHE.length, 11, '栽禾十一日');
eq(zaiheOf('庚午').吉日, true, '庚午栽禾');
eq(zaiheOf('甲子').吉日, false, '甲子非栽禾');

/* 割禾吉日 */
eq(GEHE.length, 11, '割禾十一日');
eq(geheOf('庚午').吉日, true, '庚午割禾');
eq(geheOf('甲子').吉日, false, '甲子非割禾');

/* 出料与入口 */
const ent = { date: { year: 2005, month: 6, day: 9 }, time: { hour: 0, minute: 0 }, gender: 'female' };
ok((await taiyiBamenText(ent, '太乙八门')).text.includes('落第 1 宫'), '太乙出料（基准日甲子起一宫）');
ok((await kanyuText(ent, '贪狼 廉贞')).text.includes('主贪狼生对廉贞'), '峦头出料生克');
ok((await qizhengText(ent, '张')).text.includes('偏垣'), '七政出料命宿');
ok((await wuxingDayiText(ent, '水')).text.includes('生数 1'), '五行生成数出料');
ok((await jingfangText(ent, '姤')).text.includes('乾宫'), '京房出料');
ok((await huozhulinText(ent, '姤')).text.includes('卦身：午'), '火珠林出料');
ok((await bingjianText(ent, '金 火')).text.includes('其贵非常'), '冰鉴出料');
ok((await yanqinText(ent, '角')).text.includes('角木蛟'), '演禽出料');
ok((await shanxiangText(ent, '壬山兼子')).text.includes('主子孙富贵'), '二十四山出料');
ok((await suixingText(ent, '岁星纪年')).text.includes('作噩'), '岁星纪年出料（2005 乙酉）');
ok((await yuxiajiText(ent, '玉匣记')).text.includes('伏断日：虚星'), '玉匣日辰出料');
ok((await jinFuJingText(ent, '金符经')).text.includes('值日星'), '金符经出料');
ok((await cuiguanText(ent, '催官篇 震龙')).text.includes('三吉'), '催官出料');
ok((await renlunText(ent, '五官')).text.includes('保寿官'), '人伦五官出料');
ok((await tianyuText(ent, '天玉经 寅龙')).text.includes('江东'), '天玉三卦出料');
ok((await guibuText(ent, '龟卜 东')).text.includes('东龟'), '龟卜出料');
ok((await qingnangText(ent, '青囊奥语 坤山')).text.includes('巨门'), '青囊奥语出料');
ok((await xufuText(ent, '许负相法 目')).text.includes('目秀而长'), '许负相法出料');
ok((await liurenJiangText(ent, '六壬十二天将 螣蛇')).text.includes('丁巳'), '六壬天将出料');
ok((await taiyiJingText(ent, '太乙九宫')).text.includes('第 4 宫'), '太乙金镜出料');
ok((await yuguanText(ent, '玉管照神 木')).text.includes('资财阜'), '玉管照神出料');
ok((await shenxiangText(ent, '神相全编 天府')).text.includes('初年运'), '神相六府出料');
ok((await qimenYuanText(ent, '奇门三元')).text.includes('上元'), '奇门三元出料');
ok((await liurenYuejiangText(ent, '登明')).text.includes('登明'), '六壬月将出料');
ok((await liurenChangshengText(ent, '六壬长生 甲')).text.includes('长生：亥'), '六壬长生出料');
ok((await zhaijingText(ent, '宅经 虚')).text.includes('宅大人少'), '宅经虚实出料');
ok((await renshenText(ent, '人神所在')).text.includes('日干 甲 人神：头'), '人神所在出料');
ok((await nayinText(ent, '纳音 甲子')).text.includes('海中金'), '纳音出料');
ok((await zhaifaText(ent, '宅法举隅 南')).text.includes('坎局'), '宅法举隅出料');
ok((await zhaifaFangweiText(ent, '宅法举隅方位 壬')).text.includes('一白'), '宅法方位出料');
ok((await sanyuanLongText(ent, '地理古镜歌 子')).text.includes('天元'), '三元龙出料');
ok((await zhaifaXingText(ent, '推车')).text.includes('推车'), '宅法相形出料');
ok((await yuxiajiRijiText(ent, '玉匣日忌')).text.includes('火星日'), '玉匣日忌出料');
ok((await tiandeText(ent, '玉照天德')).text.includes('天德：乾'), '玉照天德出料');
ok((await daozhangText(ent, '倒杖十二法 顺杖')).text.includes('顺杖'), '倒杖出料');
ok((await sijingText(ent, '青囊序 子山')).text.includes('金'), '四经五行出料');
ok((await rudiyanText(ent, '入地眼 坤水')).text.includes('乾'), '入地眼出料');
ok((await xingxinText(ent, '十吉格')).text.includes('排衙'), '醒心录出料');
ok((await wulongText(ent, '入地眼五龙 亥')).text.includes('左兼：乾'), '五龙出料');
ok((await yuzhaoText(ent, '玉照四阳')).text.includes('阳'), '玉照四阳出料');
ok((await zangshuText(ent, '四势五害')).text.includes('童'), '葬书出料');
ok((await shiguanText(ent, '神相十观 6')).text.includes('取五官六府'), '十观出料');
ok((await liuzhuangText(ent, '柳庄相法 左耳')).text.includes('金'), '柳庄五行出料');
ok((await tianyuanText(ent, '天元五歌 离')).text.includes('上元'), '天元五歌出料');
ok((await tieguandaoText(ent, '神相铁关刀 天')).text.includes('额至眉'), '铁关刀出料');
ok((await gongduText(ent, '结喉')).text.includes('凶痣'), '公笃痣相出料');
ok((await shengqiText(ent, '玉照生气 亥')).text.includes('生气方：亥'), '玉照生气出料');
ok((await yangzhaiText(ent, '阳宅指南 三')).text.includes('看生向'), '阳宅五要出料');
ok((await zhoubiText(ent, '周髀算经 6 8')).text.includes('弦 10'), '周髀勾股出料');
ok((await rigaoText(ent, '周髀日高')).text.includes('60000'), '周髀日高出料');
ok((await zhaifaWuyaoText(ent, '宅法举隅五要 门')).text.includes('第2要：门'), '宅法五要出料');
ok((await cuiguanShenText(ent, '催官四神 乾')).text.includes('四神'), '催官四神出料');
ok((await moleyingText(ent, '公笃痣应 额')).text.includes('膝上'), '公笃痣应出料');
ok((await sanqiText(ent, '三命三奇')).text.includes('三奇'), '三命三奇出料');
ok((await yuedeText(ent, '三命月德 午')).text.includes('月德：丙'), '三命月德出料');
ok((await yuejiText(ent, '玉匣月忌')).text.includes('杨公忌日'), '玉匣月忌出料');
ok((await baijiText(ent, '彭祖百忌')).text.includes('不开仓'), '彭祖百忌出料');
ok((await shenhaoText(ent, '神号鬼哭')).text.includes('神号日'), '神号鬼哭出料');
ok((await renshenShiText(ent, '人神时 子')).text.includes('子时：人神在踝'), '人神时出料');
ok((await tianfanText(ent, '天翻地覆时')).text.includes('忌时'), '天翻地覆时出料');
ok((await siliText(ent, '四离四绝')).text.includes('四离'), '四离四绝出料');
ok((await tanbingText(ent, '探病忌')).text.includes('探病忌日'), '探病忌出料');
ok((await yilongText(ent, '疑龙十问 六')).text.includes('主客山'), '疑龙十问出料');
ok((await ershisishaText(ent, '二十四砂 担伞')).text.includes('担伞'), '二十四砂出料');
ok((await shunniText(ent, '四顺四逆')).text.includes('建宜行'), '四顺四逆出料');
ok((await miemoText(ent, '灭没日 夏')).text.includes('亢'), '灭没日出料');
ok((await shuihenText(ent, '水痕日')).text.includes('大月'), '水痕日出料');
ok((await yuguanShenText(ent, '玉管相神 深浅')).text.includes('神深'), '玉管相神出料');
ok((await jianchuBaijiText(ent, '建除百忌 建')).text.includes('宜出行'), '建除百忌出料');
ok((await yangzhaiSanyuanText(ent, '阳宅三元 上元')).text.includes('东北'), '阳宅三元出料');
ok((await zhenfuText(ent, '镇宅灵符 12')).text.includes('第12道'), '镇宅灵符出料');
ok((await zhenfuGongText(ent, '镇宅供养 七月初七')).text.includes('七月初七'), '镇宅供养出料');
ok((await tianyiText(ent, '天乙贵人 甲')).text.includes('丑、未'), '天乙贵人人出料');
ok((await tiansheText(ent, '天赦母仓 春')).text.includes('戊寅'), '天赦母仓出料');
ok((await taisuiText(ent, '太岁出游 东')).text.includes('甲子'), '太岁出游出料');
ok((await tianenText(ent, '天恩月恩 1')).text.includes('月恩 丙'), '天恩月恩出料');
ok((await wangxiangText(ent, '用日旺相 春')).text.includes('旺 木'), '用日旺相出料');
ok((await fanzhiText(ent, '反支日 子')).text.includes('初六'), '反支日出料');
ok((await huangwuText(ent, '荒芜日 春')).text.includes('巳、酉、丑'), '荒芜日出料');
ok((await zhaiFangText(ent, '宅经方位 乾')).text.includes('天门'), '宅经方位出料');
ok((await liuyiText(ent, '六仪三奇 乙')).text.includes('三奇'), '六仪三奇出料');
ok((await sandeText(ent, '三德相合 甲')).text.includes('甲 与 己'), '三德相合出料');
ok((await luowangText(ent, '天罗地网 火命')).text.includes('天罗'), '天罗地网出料');
ok((await jiaozhaiText(ent, '醮宅五方 东')).text.includes('青龙'), '醮宅五方出料');
ok((await wenchangText(ent, '文昌贵人 甲')).text.includes('文昌在 巳'), '文昌贵人出料');
ok((await taijiText(ent, '太极贵人 甲')).text.includes('子、午'), '太极贵人出料');
ok((await jinyuText(ent, '金舆 甲')).text.includes('金舆 辰'), '金舆出料');
ok((await taohuaText(ent, '桃花红艳 亥')).text.includes('桃花 子'), '桃花红艳出料');
ok((await guchenText(ent, '孤辰寡宿 子')).text.includes('孤辰 寅'), '孤辰寡宿出料');
ok((await jieshaText(ent, '劫煞亡神 申')).text.includes('劫煞 巳'), '劫煞亡神出料');
ok((await xiangciText(ent, '相法次序 先观骨格')).text.includes('先观骨格'), '相法次序出料');
ok((await wuyueText(ent, '五岳四渎 左颧')).text.includes('泰岳'), '五岳四渎出料');
ok((await shangwuText(ent, '上兀下兀 甲')).text.includes('正月起 乾'), '上兀下兀出料');
ok((await shenxiangWuguanText(ent, '五官 眉')).text.includes('保寿官'), '五官出料');
const a = await analyze('京房八宫 姤');
ok(a.type === 'results' && a.results[0].key === 'jingfang-bagong', 'analyzer 命中京房八宫');

export const passed = pass;
export const failed = fail;
export function run() { return { passed: pass, failed: fail }; }
if (fail) { console.error(`extra-algorithms: 通过 ${pass} 项，失败 ${fail} 项`); process.exitCode = 1; }
else console.log(`extra-algorithms: 通过 ${pass} 项，失败 0 项`);
