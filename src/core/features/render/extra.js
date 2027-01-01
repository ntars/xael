/**
 * src/core/features/render/extra.js —— 太乙八门 / 撼龙九星 / 七政四余 / 五行生成数 / 京房八宫 / 火珠林卦身 / 冰鉴五行
 * 文本出料（入参统一 birthPack + 问句文本）。
 */

import { daySexagenary } from '../../calendar/sexagenary.js';
import { xiu28Of } from '../../almanac/lunar-mansions.js';
import { taiyiBamenChart, taiyiBamenDaily, taiyiYearDoorOfYear } from '../../taiyi-bamen/index.js';
import { JIUXING, SANJI, fengXing, jiuXingShengKe } from '../../kanyu-core/index.js';
import {
  XIU_WUXING, ZHENG_XIU, liMingYuan, siyuJiXiong, SIYU, ZHI_ORDER, GONG_NAMES,
  XIU_GONG, GONG_WUXING, WANG_GONG, MIAO_GONG, LE_GONG, NU_GONG, HUA_YAO,
  BIAN_YAO_NAMES, SHENG_KE, gongOfXiu, wangGongOf, miaoWangOf, bianYaoOf,
  xunOf, shengKeOf, shengKeBetween, santaiOf, tianGuanOf, sunGongOfLon,
  liMingGongBySunHour, SHIYI_YAO,
} from '../../qizheng/index.js';
import { solarToJdn } from '../../calendar/julian.js';
import { beijingToJDE, sunLon } from '../../calendar/astronomy.js';
import { hourBranchIndex } from '../../calendar/sexagenary.js';
import { WUXING_ORDER, wuxingShengChengOf, wuxingOfGan, wuxingOfZhi } from '../../wuxing-dayi/index.js';
import { BAGONG, bagongOf, palaceOf } from '../../jingfang-bagong/index.js';
import { guashenOfGua } from '../../huozhulin/index.js';
import { HE_RULES, bingjianHe, wxOf } from '../../bingjian/index.js';
import { YANQIN_28, YANQIN_36, yanqinOfXiu, yanqinOfDay } from '../../yanqin/index.js';
import { SHAN_ORDER, shanxiangOf } from '../../ershisishan/index.js';
import { SUI_ORDER, suixingOfBranch } from '../../suixing/index.js';
import { yearSexagenary } from '../../calendar/sexagenary.js';
import { solarToLunisolar } from '../../calendar/lunisolar.js';
import { shiEDaBaiOf, shiERiOf, fuduanOf, jinFuJingOf } from '../../yuxiaji/index.js';
import { cuiguanOf, SAN_JI, LIU_XIU } from '../../cuiguan/index.js';
import { WUGUAN, LIUFU, wuguanText, liufuText } from '../../renlun/index.js';
import { SAN_GUA, tianyuOf } from '../../tianyu/index.js';
import { GUIBU, guibuOf } from '../../guibu/index.js';
import { QINGNANG, qingnangOf } from '../../qingnang/index.js';
import { XUFU_SECTIONS, xufuOf } from '../../xufu/index.js';
import { JIANG_ORDER, JIANG, jiangOf } from '../../liuren-jiang/index.js';
import { TAIYI_PALACES, taiyiJinianOfYear, taiyiPalaceOfJinian, taiyiPalaceOfYear } from '../../taiyi-jing/index.js';
import { YUGUAN_WUXING, yuguanOf } from '../../yuguan/index.js';
import { LIUFU as SHEN_LIUFU, liufuOf as shenLiufuOf } from '../../shenxiang/index.js';
import { qimenYuanOf } from '../../qimen-yuan/index.js';
import { YUEJIANG, yuejiangOf } from '../../liuren-yuejiang/index.js';
import { GAN_CHANGSHENG, WUXING_CHANGSHENG, changshengOf } from '../../liuren-changsheng/index.js';
import { WUXU, WUSHI, zhaijingOf } from '../../zhaijing/index.js';
import { RENSHEN_GAN, RENSHEN_ZHI, renshenOf } from '../../renshen/index.js';
import { NAYIN_60, nayinOf } from '../../nayin/index.js';
import { JU_BY_WATER, juOf } from '../../zhaifa/index.js';
import { SHAN_GUA, GUA_STAR, fangweiOf } from '../../zhaifa-fangwei/index.js';
import { SANYUAN_LONG, sanyuanLongOf } from '../../sanyuanlong/index.js';
import { YI as ZHAI_YI, XIONG as ZHAI_XIONG, xingOf } from '../../zhaifa-xing/index.js';
import { yuxiajiRijiOf } from '../../yuxiaji-riji/index.js';
import { TIANDE_MONTH, tiandeOfMonth } from '../../tiande/index.js';
import { DAOZHANG, daozhangOf } from '../../daozhang/index.js';
import { SIJING, sijingOf } from '../../sijing/index.js';
import { SHUI_XIANG, xiangOfShui } from '../../rudiyan/index.js';
import { JI_GE, XIONG_GE, geOf } from '../../xingxin/index.js';
import { WULONG, wulongOf } from '../../wulong/index.js';
import { YANG_GAN, YIN_GAN, yinyangOf } from '../../yuzhao/index.js';
import { SI_SHI, WU_HAI, SI_SHOU, zangshuOf } from '../../zangshu/index.js';
import { SHIGUAN, shiguanOf } from '../../shiguan/index.js';
import { SANYUAN_FANG, tianyuanOf } from '../../tianyuan/index.js';
import { SANCAI, QI_SE, sancaiOf } from '../../tieguandao/index.js';
import { MOLES_GOOD, MOLES_BAD, MOLE_TYPES, gongduOf } from '../../gongdu/index.js';
import { SHENGQI, shengqiOf } from '../../shengqi/index.js';
import { gouguOf, GOUGU_EXAMPLES } from '../../zhoubi/index.js';
import { rigaoOf } from '../../rigao/index.js';
import { WU_YAO as ZHAI_WU_YAO, wuyaoOf as zhaiWuyaoOf } from '../../zhaifa-wuyao/index.js';
import { YING, yingOf } from '../../moleying/index.js';
import { SANQI, sanqiOf } from '../../sanqi/index.js';
import { YUEDE, yuedeOf } from '../../yuede/index.js';
import { yuejiOf } from '../../yueji/index.js';
import { baijiOf } from '../../baiji/index.js';
import { SHENHAO, GUIKU, shenhaoOf } from '../../shenhao/index.js';
import { RENSHEN_SHI, renshenShiOf } from '../../renshen-shi/index.js';
import { TIANFAN, tianfanOf } from '../../tianfan/index.js';
import { SI_LI, SI_JUE, siliOf } from '../../sili/index.js';
import { BUSIANG, TANBING, tanbingOf } from '../../tanbing/index.js';
import { SHI_WEN, yilongOf } from '../../yilong/index.js';
import { ERSHISISHA, ershisishaOf } from '../../ershisisha/index.js';
import { SHUN, NI } from '../../shunni/index.js';
import { MIEMO, miemoOf } from '../../miemo/index.js';
import { SHUIHEN, shuihenOf } from '../../shuihen/index.js';
import { SHEN_RULES, yuguanShenOf } from '../../yuguan-shen/index.js';
import { JIANCHU, jianchuBaijiOf } from '../../jianchu-baiji/index.js';
import { FU72, zhenfuOf } from '../../zhenfu/index.js';
import { SANYUAN_SHUI, sanyuanShuiOf } from '../../yangzhai-sanyuan/index.js';
import { SHENGJIANG, JISHI, zhenfuGongOf } from '../../zhenfu-gong/index.js';
import { TIANYI, tianyiOf } from '../../tianyi/index.js';
import { TIAN_SHE, MU_CANG, TU_WANG, tiansheOf } from '../../tianshe/index.js';
import { CHUYOU, HUANWEI, taisuiOf } from '../../taisui/index.js';
import { TIAN_EN, YUE_EN, tianenOf } from '../../tianen/index.js';
import { WANGXIANG, wangxiangOf } from '../../wangxiang/index.js';
import { FANZHI, fanzhiOf } from '../../fanzhi/index.js';
import { HUANGWU, SI_FEI, huangwuOf } from '../../huangwu/index.js';
import { ZHAI_FANG, zhaiFangOf } from '../../zhai-fangwei/index.js';
import { LIUYI, SANQI_RI, liuyiOf } from '../../liuyi/index.js';
import { SANDE, sandeOf } from '../../sande/index.js';
import { LUOWANG, luowangOf } from '../../luowang/index.js';
import { JIAOZHAI, jiaozhaiOf } from '../../jiaozhai/index.js';
import { WENCHANG, wenchangOf } from '../../wenchang/index.js';
import { TAIJI, taijiOf } from '../../taiji/index.js';
import { JINYU, jinyuOf } from '../../jinyu/index.js';
import { TAOHUA, HONGYAN, taohuaOf, hongyanOf } from '../../taohua/index.js';
import { GUCHEN, guchenOf } from '../../guchen/index.js';
import { JIESHA, jieshaOf } from '../../jiesha/index.js';
import { XIANG_CI, xiangciOf } from '../../xiangci/index.js';
import { WUYUE, SIDU, wuyueOf } from '../../wuyue/index.js';
import { SHANGWU, YANG_STEM, YIN_STEM, shangwuOf } from '../../shangwu/index.js';
import { WUGUAN as SG_WUGUAN, wuguanOf as sgWuguanOf } from '../../wuguan/index.js';
import { SANTING, santingOf } from '../../santing/index.js';
import { DAY8, DAY6, datouxiuOf } from '../../datouxiu/index.js';
import { YUEKONG, yuekongOf } from '../../yuekong/index.js';
import { YANG_GAN as GJ_YANG_GAN, BRANCHES as GJ_BRANCHES, goujiaoOf } from '../../goujiao/index.js';
import { YIMA, yimaOf } from '../../yima/index.js';
import { LUSHEN, lushenOf } from '../../lushen/index.js';
import { MAOFA, JINYE, maofaOf } from '../../tieguandao-maofa/index.js';
import { NVXIANG, nvxiangOf } from '../../nvxiang/index.js';
import { NVGUIJIAN, nvguijianOf } from '../../nvguijian/index.js';
import { NV_GUI, NV_YAO, NV_JIAN, nvshiOf } from '../../nvshi/index.js';
import { PINJI, pinjiOf } from '../../pinji/index.js';
import { HEZHI, hezhiOf } from '../../tieguandao-hezhi/index.js';
import { NVXING, NVKU, nvxingkuOf } from '../../nvxingku/index.js';
import { LIUZHUANG_WUXING, liuzhuangWuxingOf } from '../../liuzhuang-wuxing/index.js';
import { WUGUAN_LZ, LIUFU_LZ, lzWuguanLiufuOf } from '../../liuzhuang-wuguanliufu/index.js';
import { XIANGKE, xiangkeOf } from '../../liuzhuang-xiangke/index.js';
import { YANGREN, yangrenOf } from '../../yangren/index.js';
import { SHUZHU, SIZHU, shuzhuOf } from '../../shuzhu/index.js';
import { ZAOZAO, MONTH_ZHI, zaozaoOf } from '../../zaozao/index.js';
import { PINGJI, pingjiOf } from '../../pingji/index.js';
import { SHANGLIANG, shangliangOf } from '../../shangliang/index.js';
import { QIGONG, qigongOf } from '../../qigong/index.js';
import { CHUFANG, chufangOf } from '../../chufang/index.js';
import { CANGKU, XIUCANG, cangkuOf } from '../../cangku/index.js';
import { ANCHUANG, anchuangOf } from '../../anchuang/index.js';
import { ZAOCHUANG_JISU, zaochuangOf } from '../../zaochuang/index.js';
import { HEZHANG, hezhangOf } from '../../hezhang/index.js';
import { ANJING, anjingOf } from '../../anjing/index.js';
import { ZAOQU, ZAOJIU_DAY, zaojiuOf } from '../../zaojiu/index.js';
import { HEJIANG, hejiangOf } from '../../hejiang/index.js';
import { MAIZHU, maizhuOf } from '../../maizhu/index.js';
import { ZHUJUAN, zhujuanOf } from '../../zhujuan/index.js';
import { JIQI, jiqiOf } from '../../jiqi/index.js';
import { GAN_WUXING, ZHI_WUXING, ganzhiWuxingOf } from '../../ganzhi-wuxing/index.js';
import { CHUANJING, XIUJING, chuanjingOf } from '../../chuanjing/index.js';
import { KAIGOU, kaigouOf } from '../../kaigou/index.js';
import { XIETU, xietuOf } from '../../xietu/index.js';
import { ZUOCE, TIANLONG, DIYA, zuoceOf } from '../../zuoce/index.js';
import { FAMU, famuOf } from '../../famu/index.js';
import { JINGU, jinguOf } from '../../jingu/index.js';
import { XIAYANG, xiayangOf } from '../../xiayang/index.js';
import { ZAIHE, zaiheOf } from '../../zaihe/index.js';
import { GEHE, geheOf } from '../../gehe/index.js';
import { LIUE, liueOf } from '../../liue/index.js';
import { SI_SHEN, BA_JIANG, SAN_HUO, SAN_YANG, cuiguanShenOf } from '../../cuiguan-shen/index.js';
import { WU_YAO, wuyaoOf } from '../../yangzhai/index.js';
import { WUXING_PARTS, WUGUAN as LZ_WUGUAN, LIUFU as LZ_LIUFU, liuzhuangOf } from '../../liuzhuang/index.js';
import { fourPillarsChart } from '../../four-pillars/chart.js';
import { daySexagenaryIndex } from '../../calendar/sexagenary.js';


const D = (ent) => (ent && ent.date && ent.date.year ? ent.date : null);
const dayGzOf = (d) => daySexagenary(d.year, d.month, d.day);

function dayGzLine(d) {
  const gz = dayGzOf(d);
  return `${d.year}-${String(d.month).padStart(2, '0')}-${String(d.day).padStart(2, '0')} 日柱 ${gz}`;
}

/** 从问句里找第一个属于 names 的词（长词优先） */
function pickName(text, names) {
  const t = String(text || '');
  return names.filter((n) => t.includes(n)).sort((a, b) => b.length - a.length)[0] || null;
}

export function taiyiBamenText(ent, text) {
  const d = D(ent);
  if (!d) return { prompt: '请先填历元（公历日期），以太乙八门入式按日干支起宫。' };
  const gz = dayGzOf(d);
  const r = taiyiBamenChart(gz[0], gz[1]);
  if (!r) return { prompt: '日柱不在可算范围，请调整历元。' };
  const daily = taiyiBamenDaily(gz[0], gz[1]);
  const yearDoor = taiyiYearDoorOfYear(d.year);
  const L = [];
  L.push('【太乙八门入式】依《黄帝太乙八门入式诀》以日干支入式，阳卦顺行、阴卦逆行。');
  L.push(`历元：${dayGzLine(d)}（${r.yinYang}日，${r.xun}旬）`);
  L.push(`起宫：第 ${r.start} 宫；行 ${r.path.length - 1} 步，落第 ${r.palace} 宫（${r.gua}宫）`);
  L.push(`所得八门：${r.door || '中宫不立门'}${r.door ? '' : '（落中五宫，不立门）'}`);
  L.push(`三奇：${r.sanQiText}`);
  L.push(`所历宫位门序：${r.pathDoors.join(' → ')}`);
  L.push('口径：以日干支所属旬首（甲子/甲戌/甲申/甲午/甲辰/甲寅）定起宫，本干从甲推进干序；阳日顺行、阴日逆行；九宫按 1 至 9 线性回卷，落 5 为中宫不立门。非甲日推进为结构推导，原书无逐日配干明文。');
  if (daily) L.push(`另法（《黄帝太乙八门入式诀·官私备用法》/《黄帝太乙八门逆顺生死诀》「休门三日移一宫」60 日表）：本日休门在第 ${daily.xiuPalace} 宫（${daily.xiuGua}宫），本宫门 ${daily.benGongDoor}；与起式歌法异说并存，不合并。`);
  if (yearDoor) L.push(`岁计八门（《太乙金镜式经·推八门占岁计法》）：${d.year} 年直门 ${yearDoor.door}（入直门 ${yearDoor.yearsIn} 年）；原书算例：开元十二年甲子开门、三十一年甲午休门。`);
  L.push('参证：《黄帝太乙八门逆顺生死诀·阳遁》「甲子一休，甲戌三伤，甲申六开，甲午八生」、《太乙金镜式经·推八门所主法》「生门直艮位东北……伤门直震位正东」、《钦定协纪辨方书·八门九星定例歌》「伤门三震位……生任居艮」——门宫 3震伤 / 8艮生 逐条对拍全符（旧版 3生/8伤 已校正）；另法 60 日表 60/60 与岁计八门原书算例 2/2 逐条对拍全符。');
  L.push('证据档：B（主法起式歌：六甲起宫/门宫/八节逐条对拍；非甲日推进为结构推导）/ A（另法 60 日表与岁计八门原文直证）。');
  return { text: L.join('\n') };
}

export function kanyuText(ent, text) {
  const names = Object.keys(JIUXING);
  const picked = names.filter((n) => String(text || '').includes(n));
  const L = [];
  L.push('【撼龙九星峦头】依《撼龙经》九星配五行、峰形与吉凶，附《青乌经》峦头纲领。');
  if (picked.length >= 2) {
    const [a, b] = picked;
    const sk = jiuXingShengKe(a, b);
    L.push(`主星：${a}（${JIUXING[a].wx}，${JIUXING[a].ji}，${JIUXING[a].shape}）`);
    L.push(`对星：${b}（${JIUXING[b].wx}，${JIUXING[b].ji}，${JIUXING[b].shape}）`);
    L.push(`生克：${sk.relation || '—'}；${sk.verdict}`);
  } else if (picked.length === 1) {
    const r = fengXing(picked[0]);
    L.push(`星名：${picked[0]}｜五行：${r.wx}｜峰形：${r.shape}｜吉凶：${r.ji}${r.sanji ? '（三吉之一）' : ''}`);
    L.push(`断语：${r.note}`);
  } else {
    for (const n of names) {
      const r = JIUXING[n];
      L.push(`${n}（${r.wx}）：${r.shape}，${r.ji}；${r.note}`);
    }
  }
  L.push(`三吉：${SANJI.join('、')}；吉星之下无不吉，凶星作关锁亦可取。`);
  L.push('青乌纲领：大水洋朝，无极之贵；空阔平夷，生气秀丽。');
  L.push('证据档：B（《撼龙经》九星配五行与吉凶、《青乌经》纲领明文；逐峰细辨需互参）。');
  return { text: L.join('\n') };
}

export function qizhengText(ent, text) {
  const d = D(ent);
  const xiNames = Object.keys(XIU_WUXING);
  const picked = pickName(text, xiNames);
  const dayXiu = d ? xiu28Of(d.year, d.month, d.day).宿 : null;
  const xiu = picked || dayXiu || '角';
  const lm = liMingYuan(xiu);
  const gong = gongOfXiu(xiu);
  const L = [];
  L.push('【七政四余立命】依《星命总括》二十八宿垣次与四余吉凶，兼采《星学大成》庙旺化曜、《乾元秘旨》四余生克/立命/三台/天官。');
  if (d) L.push(`历元：${d.year}-${String(d.month).padStart(2, '0')}-${String(d.day).padStart(2, '0')}，当日值宿 ${dayXiu}${picked ? `；查询命宿 ${picked}` : ''}`);
  L.push(`命宿：${lm.xuan}｜宿五行：${lm.wuxing}｜所归七政：${lm.zheng}｜${lm.yuan}`);
  if (gong) L.push(`命宿宫位（《星学大成·定十二宫神二十八宿分野所属》）：${gong.gong}宫（${gong.name}）｜宫五行：${gong.wuxing}`);
  if (gong) {
    const mw = miaoWangOf(lm.zheng, gong.gong);
    if (mw) L.push(`庙旺尅忌（《星学大成·论庙旺尅忌歌》）：${lm.zheng}（${mw.starWuxing}）临${mw.gong}宫（${mw.gongWuxing}）→ ${mw.relation}（${mw.label}）`);
  }
  const wg = wangGongOf(lm.zheng);
  if (wg) L.push(`七政旺宫（《星学大成·七政旺宫星度歌》）：${lm.zheng}旺${wg.宫}宫${wg.宫名}${wg.宫度}度（${wg.宿}宿${wg.宿度}度）`);
  {
    const parts = [];
    const mg = MIAO_GONG[lm.zheng];
    const lg = LE_GONG[lm.zheng];
    const ng = NU_GONG[lm.zheng];
    if (mg) parts.push(`庙宫 ${mg}`);
    if (lg) parts.push(`乐乡 ${lg.join('')}`);
    if (ng) parts.push(`怒宫 ${ng}`);
    if (parts.length) L.push(`星曜喜宫/怒宫（《星学大成·星曜喜宫歌》《星学大成·星曜怒宫歌》）：${parts.join('；')}`);
  }
  const yu = Object.keys(SIYU).filter((k) => String(text || '').includes(k));
  if (yu.length) {
    const r = siyuJiXiong(yu);
    L.push(`四余：${yu.join('、')}；${r.verdict}`);
  } else {
    L.push('四余：计都（岁）、罗睺、孛（彗）、气（彗）；四余不宜冲突，惟喜独行为佳。');
  }
  if (yu.length >= 2) {
    const pairs = [];
    for (let i = 0; i < yu.length; i += 1) {
      for (let j = i + 1; j < yu.length; j += 1) {
        const a = yu[i], b = yu[j];
        pairs.push(`${a}${b}：正五行${shengKeBetween(a, b, '正五行')}／变五行${shengKeBetween(a, b, '变五行')}`);
      }
    }
    L.push(`所询四余生克（《乾元秘旨·正五行》《乾元秘旨·变五行》）：${pairs.join('；')}`);
  }
  const skText = (mode) => ['计', '罗', '孛', '气'].map((s) => {
    const r = shengKeOf(s, mode);
    const parts = [];
    if (r.生.length) parts.push(`生${r.生.join('')}`);
    if (r.克.length) parts.push(`克${r.克.join('')}`);
    return `${s}${parts.join('、')}`;
  }).join('；');
  L.push(`四余生克（《乾元秘旨·正五行》）：${skText('正五行')}`);
  L.push(`四余生克（《乾元秘旨·变五行》）：${skText('变五行')}`);
  if (d) {
    const h = ent && ent.time && ent.time.hour != null ? ent.time.hour : null;
    const ygz = yearSexagenary(d.year, d.month, d.day, h == null ? undefined : h);
    const gan = ygz[0], zhi = ygz[1];
    const by = bianYaoOf(gan);
    L.push(`年干支：${ygz}｜天元禄（《星学大成·论禄勲》《乾元秘旨·变五行》）：${gan}化${HUA_YAO[gan]}；变曜（《星学大成·变曜歌诀》）：${BIAN_YAO_NAMES.map((n) => `${n}${by[n]}`).join('、')}`);
    L.push(`禄勋（《星学大成·论禄勲》）：${gan}禄化${HUA_YAO[gan]}、勋在${xunOf(gan)}`);
    L.push(`三台（《乾元秘旨·三台》）：${zhi}年三台在${santaiOf(zhi)}`);
    const tg = tianGuanOf(gan);
    if (tg) {
      const order = ['天官', '七煞', '伤官', '食神', '正财', '偏财', '偏印', '正印', '劫财', '元禄'];
      L.push(`天官十神（《乾元秘旨·天官》）：${order.map((k) => `${k}${tg[k].星}`).join('、')}`);
    }
    if (h != null) {
      const jdn = solarToJdn(d.year, d.month, d.day);
      const dayNo = jdn - solarToJdn(1970, 1, 1);
      const jde = beijingToJDE(dayNo, h, (ent.time && ent.time.minute) || 0, d.year);
      const lon = sunLon(jde);
      const sg = sunGongOfLon(lon);
      const hourZhi = ZHI_ORDER[hourBranchIndex(h)];
      const ml = liMingGongBySunHour(sg.gong, hourZhi);
      if (ml) L.push(`太阳宫（黄经 ${lon.toFixed(1)}°）：${sg.gong}宫${sg.name}｜乾元秘旨立命（生时加太阳顺数至卯）：${hourZhi}时→命宫${ml.mingGong}（${ml.mingGongName}）；与命宿垣次法并存参证，不替代`);
    }
  }
  L.push('十一大曜名号（《上清十一大曜灯仪》11/11）：' + Object.entries(SHIYI_YAO).map(([k, v]) => `${k}→${v.星}`).join('、') + '；五德五行 5/5（木德岁星/火德荧惑/金德太白/水德辰星/土德地候镇星）与七政五行相符。');
  L.push('底本参证（续）：《正一敕坛仪》五方青/赤/白/黑/黄童君乘东方岁星/南方荧惑/西方太白/北方辰星/中央镇星之精——五方五星 5/5；《太上无极大道自然真一五称符上经·卷上》五方五帝上应岁星/荧惑/太白/辰星/镇星——五方五星 5/5；《太上灵宝五符序·灵宝五帝官将号》五方五帝星为岁/荧惑/镇/太白/辰——五方五星 5/5。');
  L.push('底本参证（续二）：《灵宝无量度人上品妙经符图（宋刘元道）·八数》八景日、月、木德岁星、火德荧惑星、金德太白星、水德辰星、土德镇星——五德五星 5/5、日月+五政 7/7；《灵宝净明院教师周真公起请画》北方辰星、东方岁星、南方荧惑星、西方太白星、中央镇星——五方五星 5/5；《太上金柜玉镜延生洞玄烛幽忏》木德岁星君、火德荧惑星君、金德太白星君、水德辰星君、土德镇星君——五德五星 5/5；《太上三洞传授道德经紫虚箓拜表仪》东方岁星、南方荧惑、中央镇星、西方太白、北方辰星——五方五星 5/5；《太上洞玄灵宝投简符文要诀》东方青木岁星、南方赤火、中央黄土、西方白金、北方玄水——五方五星 5/5；《金箓十回度人早朝开收仪》《金箓十回度人午朝开收仪》《金箓十回度人晚朝开收仪》三书合观：太阳帝君、太阴皇君、岁星、荧惑、太白、辰星、镇星、罗睺、计都、紫炁、月孛——十一大曜 11/11，五德五行 5/5（底本北方作「辰门星君」、罗□缺字照录）。');
  L.push('底本参证（续三）：《中天紫微星真宝忏》日宫炎光太阳帝君、月府素曜太阴皇君、东方木德岁星星君、南方火德荧□星君、西方金德木白星君、北方水德伺晨星君、中央土德镇星星君、交杴神首罗喉星君、交中神尾计都星君、天乙华阳紫炁星君、太乙华阴月孛星君——十一大曜 11/11、五德五星 5/5（底本「荧□」「木白」「罗喉」OCR 异写照录、伺晨即辰星）；《元辰章醮立成历·卷上》东方青帝君岁星君/南方赤帝君荧惑星君/西方白帝君太白星君/北方玄冥五帝君辰星君/中央轩辕黄帝君镇星君——五方五星 5/5；《上清佩符文诀》三元豁落岁星精符/五元豁落荧惑星精符/四元豁落太白星精符/六元豁落辰星精符/七元豁落镇星精符分应东/南/西/北/中岳——五方五星 5/5、五岳 5/5；《太上洞玄灵宝授度仪》岁星辅肝/荧惑辅心/镇星辅脾/太白检肺/北辰辅肾——五方五星 5/5（北辰即辰星）；《上清六甲祈祷秘法》东方木德岁星真君/南方火德荧惑星君/西方金德太白星君/北方水德辰星真君/中央土德镇星真君——五德五星 5/5、五方五星 5/5；《四斗二十八宿天帝大箓》东方青帝灵威仰其精岁星下应泰山/南方赤帝赤熛弩其精荧惑下应衡山/西方白帝白招矩其精太白下应华山/北方黑帝叶光纪其精辰星下应恒山/中央黄帝含枢纽其精镇星下应嵩山——五方五星 5/5、五帝/五岳 5/5；《太上洞神太元河图三元仰谢仪·神位第二》日寅卯间/月酉戌间/岁星卯/荧惑星午/太白星酉/辰星子/镇星中——七曜 7/7、五方五星 5/5；《金箓斋投简仪》《金箓延寿设醮仪》五星都咒「水星却灾，木德致昌。荧惑消祸，太白辟兵。镇星四据」——五星五行 5/5，无五方配属；五方卫灵咒东作明星、南作荧星，照录不并入。');
  L.push('底本参证（续四）：《上清紫微帝君南极元君玉经宝诀》存西方太白星、北方辰星、东方木星、南方荧惑星、中央镇星——五方五星 5/5（东方作木星，即岁星）。');
  L.push('底本参证（续五）：《金箓设醮仪》《伏魔经坛谢恩醮仪》五星都咒「五星列照（伏魔本作「烈照」照录），焕明五方。水星却灾，木德致昌。荧惑消祸，太白辟兵。镇星四据，家国利亨」——五星五行 5/5（水/木/火/金/土），无五方配属；与《金箓斋投简仪》《金箓延寿设醮仪》同咒互证。');
  L.push('口径：正垣宿依《星命总括》原文明列（星鬼尾室虚牛翼觜房娄亢），余为偏垣；命宿宫位依《星学大成·定十二宫神二十八宿分野所属》；庙旺/化曜依《星学大成》，四余生克/三台/天官/太阳立命依《乾元秘旨》；命宿垣次法与乾元秘旨太阳立命法两说并存参证，不合并。');
  L.push('证据档：B（《星命总括》垣次、《星学大成》庙旺化曜、《乾元秘旨》四余生克/立命/三台/天官皆明文；逐度精算与命宫宿度仍需互参，维持 B 不夸大）。');
  return { text: L.join('\n') };
}

export function wuxingDayiText(ent, text) {
  const d = D(ent);
  const picked = WUXING_ORDER.find((w) => String(text || '').includes(w));
  let dayWx = null;
  if (d) {
    const gz = dayGzOf(d);
    dayWx = { gz, ganWx: wuxingOfGan(gz[0]), zhiWx: wuxingOfZhi(gz[1]) };
  }
  const wx = picked || (dayWx && dayWx.ganWx) || '水';
  const sc = wuxingShengChengOf(wx);
  const L = [];
  L.push('【五行生成数】依《五行大义》论五行生成数：天一生水、地六成之，五位相得而各有合。');
  if (d && dayWx) L.push(`历元：${d.year}-${String(d.month).padStart(2, '0')}-${String(d.day).padStart(2, '0')}，日柱 ${dayWx.gz}（天干${dayWx.ganWx}，地支${dayWx.zhiWx}）`);
  L.push(`所取五行：${wx}｜生数 ${sc.生数}｜成数 ${sc.成数}｜方位 ${sc.方位}｜天干 ${sc.天干}｜地支 ${sc.地支}`);
  L.push('五行总表：' + WUXING_ORDER.map((w) => {
    const v = wuxingShengChengOf(w);
    return `${w} ${v.生数}/${v.成数}`;
  }).join('；'));
  L.push('口径：水一六、火二七、木三八、金四九、土五十；土王四季而居中央，五行更互须土。');
  L.push('参证：《周易启蒙翼传·上篇》「天一生水地六成之……一二三四五者生之之序，六七八九十者成数」——生数 5/5、成数 5/5、方位 5/5、十干 5/5、十二支 5/5（底本「己午」讹字当作巳午）；《淙山读周易》「一二三四五者五行之生数也，六七八九十者五行之成数也」及五行方位——生数 5/5、成数 5/5、方位 5/5；《易传灯·后天八卦》「一水二火三木四金五土」「六为水之成七为火之成八为木之成九为金之成」——生数 5/5、成数 4/4（土成数十原文未明言）。');
  L.push('参证（续）：《周易杭氏学·河图洛书》一六水/二七火/三八木/四九金/五十土及北南东西中——生数/成数/五行/方位 5/5；《周易阐真·河图》一六北壬癸水、二七南丙丁火、三八东甲乙木、四九西庚辛金、五十中戊己土——生数/成数/方位/十干 5/5；《周易爻变易缊·八卦图説》天一地六水北、地二天七火南、天三地八木东、地四天九金西、天五地十土中——生数/成数/方位 5/5；《黄帝阴符经注（金唐淳）·富国安民演法章中》水一火二木三金四土五为生数、水六火七木八金九土十为成数——生数 5/5、成数 5/5（方位未列）。');
  L.push('参证（续三）：《周易郑康成注》天一生水于北、地二生火于南、天三生木于东、地四生金于西、天五生土于中；地六成水于北、天七成火于南、地八成木于东、地九成金于西、地十成土于中——生数 5/5、成数 5/5、方位 5/5；《周易参同契分章通真义·金为水母章第二十四》水一、火二、木三、金四、土五——生数 5/5（成数未列）；《阴符经讲义·五行生成图说》《黄帝阴符经讲义·五行生成图说》天一生水、地二生火、天三生木、地四生金、天五生土——生数 5/5（成数未列）。');
  L.push('参证（续四）：《铜符铁卷·坛台直义》「书八卦符，水一火二木三金四土五」——生数 5/5（成数/方位未列）；《三易备遗·河圗洛书》天一生水成之者地六、地二生火成之者天七、天三生木成之者地八、地四生金成之者天九、天五生土成之者地十，一与六合于北、二与七合于南、三与八合于东、四与九合于西、五与十合于中——生数/成数/方位 5/5（底本以 45 为河图、55 为洛书，与朱子异说照录）；《周易洗心·读易法》天一生水地六成之而居北、地二生火天七成之而居南、天三生木地八成之而居东、地四生金天九成之而居西、天五生土地十成之而居中——生数/成数/方位 5/5；《神峰通考·五星谬说类》「原天一生水，地二生火，即以水一、火二、木三、金四、土五次第列之」——生数 5/5（成数/方位未列；在驳纳音段中列生数次序，照录）。');
  L.push('参证（续五）：《周易传义大全·系辞传》「河圗之位一与六共宗而居乎北，二与七为朋而居乎南，三与八同道而居乎东，四与九为友而居乎西，五与十相守而居乎中」及「天以一生水而地以六成之……天以五生土而地以十成之」——生数/成数/方位/五行 5/5（底本「十于」即十干、「戊巳」即戊己，照录）。');
  L.push('参证（续六）：《乾坤凿度·生天数》「天本一而立，一为数源，地配生六成天地之数，合而成【水】性；天三地八【木】，天七地二【火】，天五地十【土】，天九地四【金】」——生数/成数 5/5（底本「天七地二」「天九地四」成数在前，照录；方位未列）。');
  L.push('证据档：B（生成数原文直证；干支配五行为通行体系）。');
  return { text: L.join('\n') };
}

const ALL_GUA = Object.values(BAGONG).flat();

export function jingfangText(ent, text) {
  const gua = pickName(text, ALL_GUA);
  const L = [];
  L.push('【京房八宫卦序】依《京氏易传》八卦分八宫，每宫八卦，共六十四卦，配世应。');
  if (gua) {
    const info = bagongOf(gua);
    L.push(`卦名：${info.gua}｜所属宫：${info.palace}宫｜世次：${info.generationName}`);
    L.push(`世爻：第 ${info.世} 爻｜应爻：第 ${info.应} 爻`);
    L.push(`本宫八世：${palaceOf(info.palace).join('、')}`);
  } else {
    for (const [palace, list] of Object.entries(BAGONG)) L.push(`${palace}宫：${list.join('、')}`);
    L.push('可用问句带卦名（如「京房八宫 姤」）查单卦世应。');
  }
  L.push('口径：本宫世六应三，一世世初应四，二世世二应五，三世世三应上，四世世四应初，五世世五应二，游魂世四应初，归魂世三应上。');
  L.push('底本参证：《周易图·八卦推六十四卦图》八宫六十四卦世次 63/64（底本艮宫归魂作「天火同人」，当为「风山渐」，照录不并入；娠/逐/央/怛/赛/元妄等 OCR 异写仅解析兼容）；《周易音义》27 卦宫属世次 27/27（底本「干/兊」即乾/兑，「嗑」脱「噬」）；《周易古占法·占说第八》《卦变考略·卷上》八纯卦自初变至五世、游魂、归魂世次生成规则参证。');
  L.push('底本参证（续）：《周易集注·卷首上》八卦变六十四卦图八宫六十四卦世次 61/64——离宫二世鼎、四世蒙、艮宫五世履底本缺字「□□」，其余 61 卦与 BAGONG 全符（底本「遯/頥」异写照录）；《古周易》「八纯卦自一世至五世而次之以游魂归魂者也」——八宫世次生成规则参证（原书述刘牧说）。');
  L.push('证据档：B（八宫与卦名依原书；世应取京房通例）。');
  return { text: L.join('\n') };
}

export function huozhulinText(ent, text) {
  const gua = pickName(text, ALL_GUA);
  if (!gua) return { prompt: '请给卦名（如「火珠林卦身 姤」）；本项按世爻阴阳与爻位起卦身。' };
  const r = guashenOfGua(gua);
  if (!r) return { prompt: `未收卦名「${gua}」，请换一个六十四卦短名（如乾、姤、泰）。` };
  const L = [];
  L.push('【火珠林卦身】依《火珠林》「阳世则从子月起，阴世还当午月生」定卦身。');
  L.push(`卦名：${r.gua}（${r.palace}宫·${r.generationName}）｜世爻第 ${r.世} 爻（${r.世爻}）｜应爻第 ${r.应} 爻`);
  L.push(`卦身：${r.卦身}（世爻属${r.世爻}，从${r.世爻 === '阳' ? '子' : '午'}月起，数至第 ${r.世} 爻）`);
  L.push('口径：世爻属阳从子月起，世爻属阴从午月起，逐爻顺数至世爻；只取卦身结构，不作吉凶断语。');
  L.push('证据档：B（卦身起例原文直证）。');
  return { text: L.join('\n') };
}

export function bingjianText(ent, text) {
  const t = String(text || '');
  const elems = (t.match(/[木火土金水]/g) || []);
  const L = [];
  L.push('【冰鉴五行形相】依《冰鉴·第二刚柔》五行形相顺逆合，看主形带客形之宜忌。');
  if (elems.length >= 2) {
    const r = bingjianHe(elems[0], elems[1]);
    L.push(`主形：${r.main}｜客形：${r.guest}｜类属：${r.type}`);
    L.push(`断语：${r.verdict}`);
  } else {
    for (const r of HE_RULES) L.push(`${r.main}形带${r.guest}：${r.type}，${r.verdict}`);
    L.push('可用问句带两个五行（如「冰鉴五行 金 火」）直接判一组。');
  }
  L.push('口径：原文只列顺合（木带火、水带木）、逆合（金带火、水带土、木带金）及三组逆合反例；其余为杂格。');
  L.push('证据档：B（原文直证；不推广未言组合）。');
  return { text: L.join('\n') };
}


export function yanqinText(ent, text) {
  const d = D(ent);
  const xiuNames = YANQIN_28.map((x) => x.宿);
  const picked = pickName(text, xiuNames);
  const day = d ? yanqinOfDay(d.year, d.month, d.day) : null;
  const q = picked ? yanqinOfXiu(picked) : null;
  const L = [];
  L.push('【演禽二十八宿】依《演禽通纂》二十八宿禽星名例与三十六禽歌，看宿禽与日支禽。');
  if (d && day) L.push(`历元：${d.year}-${String(d.month).padStart(2, '0')}-${String(d.day).padStart(2, '0')}，当日值宿 ${day.值宿}（${day.名}，${day.吉凶}）`);
  if (q) L.push(`所取宿：${q.宿}｜禽星：${q.名}｜五行：${q.五行}｜禽：${q.禽}${q.明暗 ? '｜' + q.明暗 : ''}`);
  if (d) {
    const gz = dayGzOf(d);
    const zhi = gz[1];
    const trio = YANQIN_36[zhi];
    if (trio) L.push(`日支 ${zhi} 之三十六禽：${trio.join('、')}`);
  }
  L.push('二十八宿禽名：' + YANQIN_28.map((x) => x.名).join('、'));
  L.push('口径：二十八宿禽名与明暗依原书夹注（尾火虎、箕水豹为暗禽，昴日鸡为明禽）；日支三禽依三十六禽歌。');
  L.push('参证：《事林广记前集·二十八宿》四方七宿（东宫苍龙角亢氐房心尾箕、南宫朱鸟井鬼柳星张翼轸、西宫咸池奎娄胃昴毕觜参、北宫玄武斗牛女虚危室壁）28/28 与 YANQIN_28 宿名相符。');
  L.push('参证（续）：《灵宝无量度人上品妙经符图（宋刘元道）·五方五帝所主名讳》五斗二十八宿东方角亢氐房心尾箕、南方井鬼柳星张翼轸、西方奎娄胃勖毕赀参、北方斗牛女虚危室壁——28/28 与 YANQIN_28 宿名相符（底本「勖/赀」为「昴/觜」OCR 异写）；《太上三五傍救醮五帝断殟仪》角亢氐房心尾箕、井鬼柳星张翼轸、奎娄胃昴毕觜参、斗牛女虚危室璧——28/28（「璧」即「壁」）；《金箓十回度人早朝开收仪》《金箓十回度人午朝开收仪》《金箓十回度人晚朝开收仪》三书合观东方氐房心、南方柳星张、西方胃昴毕、北方女虚危、东北尾箕斗牛、东南翼轸角亢、西南觜参井鬼、西北室壁奎娄——28/28。');
  L.push('参证（续三）：《中天紫微星真宝忏》角宿天门星君至轸宿天阶星君——28/28；《元辰章醮立成历·卷上》角亢氏房心尾箕、井鬼柳星张翼轸、奎娄胃昴毕觜参、斗牛女虚危室壁——28/28（底本「氏」为「氐」OCR 异写）；《太上洞玄灵宝授度仪》角亢氏房心尾箕、井鬼柳星张翼轸、奎娄胃昴毕觜参、斗牛女虚危室辟——28/28（底本「氏」「辟」OCR 异写）；《四斗二十八宿天帝大箓》东方箕尾心房的氐亢角、南方轸翼张星柳鬼井、西方参觜毕昴胃娄奎、北方壁室危虚女牛斗——28/28；《太上洞神太元河图三元仰谢仪·神位第二》角二、亢四、氐四、房四、心三、尾九、箕四、斗六、牛六、女四、虚三、危三、室二、璧二、奎六、娄三、胃三、勖七、毕八、赀三、参十、井八、鬼五、柳八、星七、张六、翼二十二、斡四——28/28（底本「璧/勖/赀/斡」OCR 异写）；《灵台秘苑》角为寿星、亢四星、氐四星、房四星、心三星、尾九星、箕四星、南斗六星、牵牛六星、女四星、虗二星、危三星、营室二星、东壁三星、奎十六星、娄三星、胃三星、昴七星、毕八星、觜三星、参十星、井八星、鬼四星、柳八星、星七星、张六星、翼二十二星、轸四星——28/28；《新仪象法要·卷中》东宫苍龙角亢氐房心尾箕、南宫朱鸟东井舆鬼栁七星张翼轸、西宫咸池奎娄胃昴毕觜觽参、北方元武南斗牵牛女虚危营室东壁——28/28（底本东井/舆鬼/栁/七星/觜觽/南斗/牵牛/营室/东壁异写兼容）；《钦定仪象考成·卷三十》东方七宿角亢氐房心尾箕、北方七宿斗牛女虚危室壁、南方七宿井鬼柳星张翼轸、西方七宿奎娄胃昴毕参觜——28/28。');
  L.push('参证（续四）：《北斗治法武威经》角、亢、氐（底本作「氏」）、房、心、尾、箕、斗、牛、女、虚、危、室、壁、奎、娄、胃、昴、毕、觜、参、井、鬼、柳、星、张、翼、轸——28/28 与 YANQIN_28 宿名相符（底本「氏」为「氐」OCR 异写）；北斗七星分辖二十八宿/九州分野表现行无对应，仅证宿名。');
  L.push('证据档：B（禽名与三十六禽歌原文直列；逐日值宿沿用黄历通例）。');
  return { text: L.join('\n') };
}


export function shanxiangText(ent, text) {
  const t = String(text || '');
  let a = null, b = null;
  for (const x of SHAN_ORDER) {
    if (t.includes(x + '山兼')) {
      const rest = t.slice(t.indexOf(x + '山兼') + 3);
      for (const y of SHAN_ORDER) if (rest.startsWith(y)) { a = x; b = y; break; }
    }
  }
  if (!a) {
    const m = t.match(/([壬子癸丑艮寅甲卯乙辰巽巳丙午丁未坤申庚酉辛戌乾亥])山?兼([壬子癸丑艮寅甲卯乙辰巽巳丙午丁未坤申庚酉辛戌乾亥])/);
    if (m) { a = m[1]; b = m[2]; }
  }
  if (!a) return { prompt: '请给山向（例：壬山兼子 / 子山兼癸）；本项按《二十四山八卦罗经图》查四十八向断语。' };
  const verdict = shanxiangOf(a, b);
  if (!verdict) return { prompt: `原书未收「${a}山兼${b}」这一向。` };
  const L = [];
  L.push('【二十四山兼向】依《二十四山八卦罗经图》四十八向条文，逐向照录，不改字。');
  L.push(`山向：${a}山兼${b}`);
  L.push(`断语：${verdict}`);
  L.push('口径：只作原书条文索引，不作现实吉凶建议；同书异本或未收之向不补造。');
  L.push('证据档：B（原书逐条列向与断语；底本为节录，已收四十八向）。');
  return { text: L.join('\n') };
}


export function suixingText(ent, text) {
  const d = D(ent);
  if (!d) return { prompt: '请先填历元（公历日期），以年支查岁星纪年。' };
  const h = ent && ent.time ? ent.time.hour : null;
  const ygz = yearSexagenary(d.year, d.month, d.day, h);
  const zhi = ygz[1];
  const r = suixingOfBranch(zhi);
  const L = [];
  L.push('【岁星纪年】依《马王堆汉墓帛书五星占》岁星十二岁名与所在宿次。');
  L.push(`历元：${d.year}-${String(d.month).padStart(2, '0')}-${String(d.day).padStart(2, '0')}，年柱 ${ygz}（岁支 ${zhi}）`);
  L.push(`岁名：${r.ming}｜岁星所在宿：${r.su}`);
  L.push('十二岁名：' + SUI_ORDER.map((z) => `${z}·${suixingOfBranch(z).ming}`).join('、'));
  L.push('口径：岁星正月起营室、二月东壁……十二月虚，十二岁而周；年支取立春换年。');
  L.push('证据档：B（原文岁名与宿次直列；年支换岁为结构整理）。');
  return { text: L.join('\n') };
}


export function yuxiajiText(ent, text) {
  const d = D(ent);
  if (!d) return { prompt: '请先填历元（公历日期），以年干、农历月与日干支查玉匣记日辰。' };
  const h = ent && ent.time ? ent.time.hour : null;
  const ygz = yearSexagenary(d.year, d.month, d.day, h);
  const dgz = dayGzOf(d);
  const lu = solarToLunisolar(d.year, d.month, d.day);
  const sdb = shiEDaBaiOf(ygz[0], lu ? lu.m : null, dgz);
  const ser = shiERiOf(dgz);
  const fd = fuduanOf(dgz[1]);
  const L = [];
  L.push('【玉匣记日辰】依《玉匣記》十恶大败、十恶日与伏断日三目，逐项照录原文。');
  L.push(`历元：${d.year}-${String(d.month).padStart(2, '0')}-${String(d.day).padStart(2, '0')}，年柱 ${ygz}，日柱 ${dgz}${lu ? `，农历 ${lu.y} 年 ${lu.text}` : ''}`);
  L.push(`十恶大败日：${sdb.hit ? `是（${sdb.group}年 ${sdb.hits.map((x) => x.join(' ')).join('、')}）` : `否（${sdb.group || '该年干不忌'}）`}`);
  L.push(`十恶日：${ser ? '是（日柱在十恶日歌诀十位神中）' : '否'}`);
  L.push(`伏断日：${fd || '—'}（日支 ${dgz[1]}）`);
  L.push('口径：十恶大败按年干分组与农历月、日干支核对；十恶日取歌诀十日；伏断星按日支查表。');
  L.push('证据档：B（原书逐条列年干/月/日与日支星，照录不改）。');
  return { text: L.join('\n') };
}


export function jinFuJingText(ent, text) {
  const d = D(ent);
  if (!d) return { prompt: '请先填历元（公历日期），按农历月与日序查金符经九星。' };
  const dgz = dayGzOf(d);
  const lu = solarToLunisolar(d.year, d.month, d.day);
  const idx = daySexagenaryIndex(d.year, d.month, d.day);
  const r = jinFuJingOf(lu ? lu.m : null, idx);
  if (!r) return { prompt: '农历月或日序不在可查范围，请调整历元。' };
  const L = [];
  L.push('【金符经九星】依《玉匣記》金符經九星表：四孟起妖星、四仲起惑星、四季起禾刀，逐日顺行九星。');
  L.push(`历元：${d.year}-${String(d.month).padStart(2, '0')}-${String(d.day).padStart(2, '0')}，农历 ${lu.y} 年 ${lu.text}，日柱 ${dgz}（第 ${idx + 1} 位）`);
  L.push(`月令：${r.monthCat}；值日星：${r.star}（${r.ji ? '吉星，能解诸凶' : '凶星'}）`);
  L.push('九星顺序：' + '妖星、惑星、禾刀、煞贡、直星、蔔木、角己、人专、立早。');
  L.push('口径：四孟（正四七十）、四仲（二五八十一）、四季（三六九十二）分别以甲子起妖、惑、禾，顺数至当日。');
  L.push('参证：《九天上圣秘传金符经·四孟之月/四仲之月/四季之月》三表逐日九星 180/180 与本法相符（底本讹字「或星/卜水/角巳/禾力/丁已」仅解析兼容，照录不改）；煞贡、直星、人专为吉星亦见原文。');
  L.push('证据档：B（原表逐月列星，照录不改；索引条目维持 B 不称算法直证）。');
  return { text: L.join('\n') };
}

export function cuiguanText(ent, text) {
  const t = String(text || '');
  const shan = ['震', '庚', '亥', '巽', '辛', '艮', '丙', '兑', '丁', '乾', '坤', '坎', '离', '壬', '子', '癸', '丑', '寅', '甲', '卯', '乙', '辰', '巳', '午', '未', '申', '酉', '戌'].find((x) => t.includes(x + '龙') || t.includes(x + '山')) || null;
  const L = [];
  L.push('【催官篇三吉六秀】依《催官篇》二十四山龙位分三吉、六秀与常山。');
  if (shan && cuiguanOf(shan)) {
    const r = cuiguanOf(shan);
    L.push(`龙位：${r.shan}｜归类：${r.kind}`);
  } else {
    L.push(`三吉：${SAN_JI.join('、')}`);
    L.push(`六秀：${LIU_XIU.join('、')}`);
    L.push('可带龙位查询（例：催官篇 震龙 / 巽山）。');
  }
  L.push('口径：原文只列三吉六秀，未列者归常山；只作龙位归类，不作现实吉凶建议。');
  L.push('证据档：B（原文直列三吉六秀）。');
  return { text: L.join('\n') };
}


export function renlunText(ent, text) {
  const t = String(text || '');
  const L = [];
  L.push('【人伦大统赋五官六府】依《人伦大统赋》五官分司与六府骨位，逐项照录。');
  if (t.includes('六府')) L.push(`六府：${liufuText()}`);
  if (t.includes('五官')) L.push(`五官：${wuguanText()}`);
  if (!t.includes('五官') && !t.includes('六府')) {
    L.push(`五官：${wuguanText()}`);
    L.push(`六府：${liufuText()}`);
  }
  L.push('口径：五官取原文所列口、鼻、耳、目、人中及五司；六府取两辅骨、两颧骨、两颐骨三对。');
  L.push('证据档：B（原文直列五官六府；只作部位索引）。');
  return { text: L.join('\n') };
}


export function tianyuText(ent, text) {
  const t = String(text || '');
  const shan = ['寅', '甲', '卯', '乙', '辰', '巽', '巳', '丙', '申', '庚', '酉', '辛', '戌', '乾', '亥', '壬', '午', '丁', '未', '坤', '子', '癸', '丑', '艮'].find((x) => t.includes(x + '龙') || t.includes(x + '山') || t.includes(x));
  const r = shan ? tianyuOf(shan) : null;
  const L = [];
  L.push('【天玉经三卦】依《天玉经》二十四龙分江东、江西、南北三卦。');
  if (r) L.push(`龙位：${r.shan}｜所属卦：${r.gua}｜本卦八龙：${r.list.join('、')}`);
  else {
    for (const [k, v] of Object.entries(SAN_GUA)) L.push(`${k}卦：${v.join('、')}`);
    L.push('可带龙位查询（例：天玉经 寅龙）。');
  }
  L.push('口径：三卦各收贪、巨、武三吉砂水；只作龙位归类，不作现实吉凶建议。');
  L.push('证据档：B（原文直列三卦二十四龙）。');
  return { text: L.join('\n') };
}


export function guibuText(ent, text) {
  const t = String(text || '');
  const part = ['天', '地', '东', '西', '南', '北'].find((x) => t.includes(x));
  const r = part ? guibuOf(part) : null;
  const L = [];
  L.push('【龟卜六属】依《卜法详考》所引周礼六龟名物，按方位辨色与体。');
  if (r) L.push(`方位：${r.方}｜龟名：${r.龟}｜属：${r.属}｜色：${r.色}｜体：${r.体}`);
  else {
    for (const [k, v] of Object.entries(GUIBU)) L.push(`${k}：${v.龟}（${v.属}），色${v.色}，${v.体}`);
  }
  L.push('口径：六龟名物照录原文；只作名物索引，不编造卜兆与吉凶。');
  L.push('证据档：B（周礼与注文原文直列）。');
  return { text: L.join('\n') };
}


export function qingnangText(ent, text) {
  const t = String(text || '');
  const shan = ['坤', '壬', '乙', '艮', '丙', '心', '巽', '辰', '亥', '甲', '癸', '申'].find((x) => t.includes(x + '山') || t.includes(x));
  const r = shan ? qingnangOf(shan) : null;
  const L = [];
  L.push('【青囊奥语玄空九星】依《青囊奥语》四句，查山向所配九星。');
  if (r) L.push(`山向：${r.shan}｜所配九星：${r.star}`);
  else {
    for (const [k, v] of Object.entries(QINGNANG)) L.push(`${k}：${v.join('、')}`);
    L.push('可带山向查询（例：青囊奥语 坤山）。');
  }
  L.push('口径：底本「艮丙心」之「心」照录不改；只作山向归类，不作现实吉凶建议。');
  L.push('证据档：B（原文四句直列）。');
  return { text: L.join('\n') };
}


export function xufuText(ent, text) {
  const t = String(text || '');
  const keys = ['目', '鼻', '人中', '耳', '唇', '口', '齿', '舌', '胸', '腹', '手', '脚', '阴', '尿屎', '行', '声'];
  const key = keys.find((k) => t.includes(k));
  const sec = key ? xufuOf(key) : null;
  const L = [];
  L.push('【许负相法十六篇】依《许负相法》相法十六篇，逐篇照录原书条文。');
  if (sec) {
    L.push(`篇目：${sec.title}`);
    L.push(`条文：${sec.lines.join('；')}`);
  } else {
    L.push('十六篇：' + XUFU_SECTIONS.map((x) => x.title).join('、'));
    L.push('可带篇目查询（例：许负相法 目 / 鼻 / 手）。');
  }
  L.push('口径：只作相法条文索引，不作现实吉凶建议；底本为节录，未收之篇不补造。');
  L.push('证据档：B（原文十六篇直列）。');
  return { text: L.join('\n') };
}


export function liurenJiangText(ent, text) {
  const t = String(text || '');
  const name = JIANG_ORDER.find((k) => t.includes(k));
  const r = name ? jiangOf(name) : null;
  const L = [];
  L.push('【六壬十二天将】依《六壬心镜》贵人旦暮十二天将，逐项照录名、序、干支与五行。');
  if (r) L.push(`天将：${r.将}｜序位：${r.名}｜所配：${r.干}${r.支}（${r.五行}）`);
  else {
    for (const k of JIANG_ORDER) {
      const x = JIANG[k];
      L.push(`${x.名}：${x.干}${x.支}（${x.五行}）`);
    }
  }
  L.push('口径：只作天将名物索引，不作现实吉凶建议；起课仍以六壬课式为准。');
  L.push('证据档：B（原文直列十二天将）。');
  return { text: L.join('\n') };
}


export function taiyiJingText(ent, text) {
  const d = D(ent);
  const y = d ? d.year : null;
  if (!y) return { prompt: '请先填历元（公历年份），以年积推太乙所在宫。' };
  const r = taiyiPalaceOfYear(y);
  const liang = taiyiPalaceOfJinian(707501061);
  const ju = ((r.jinian % 72) + 71) % 72 + 1;
  const L = [];
  L.push('【太乙九宫行宫】依《太乙金镜式经·积太乙所在法》推太乙所在宫与入宫年数。');
  L.push(`历元：${y} 年｜上元积年 ${r.jinian}（开元十二年甲子锚 1937281，逐年加一算）`);
  L.push(`太乙所在：第 ${r.palace} 宫｜入宫第 ${r.yearsIn} 年（3 年一宫；小周余 ${r.residue}）`);
  L.push('行宫次序：' + TAIYI_PALACES.map((p) => p + '宫').join(' → ') + '（不游中五）');
  L.push('口径：积年以周纪 360、元法 72、小周 24 依次取余；24 年小周 8 宫、每宫 3 年，余 1–24（0 作 24）按第 1–3 年一宫、第 4–6 年二宫……顺行不游中五。');
  L.push(`原书算例：梁天监三年甲申岁六月八日积日 707501061（余 261→45→21，261/60 得 4 余 21 入第五纪）→ 第 ${liang.palace} 宫（与原文「今日太乙在八宫」相符）。`);
  L.push(`参证：《太乙秘书·定主客胜负阳局七十二局》阳局 72 局太乙宫位循环（在库节录 67 局）逐局对拍全符；本年为阳局第 ${ju} 局。`);
  L.push('源流参证：《周易干凿度·卷上》「太一取其数以行九宫，四正四维皆合于十五」；太一下九宫自坎始，历坤、震、巽，还息中央，次乾、兑、艮、离——去中五得八宫次序与本法行宫次序 8/8 相符；此为九宫游宫源流，不替代《太乙金镜式经》24 年小周锚点。');
  L.push('异文：底本「推上元积年」另见「到唐开元十五年甲子岁通前计四万八百一算」一句，与「开元十二年甲子积一百九十三万七千二百八十一算」不合；本仓以开元十二年甲子 1937281 为锚，不取前句。');
  L.push('证据档：A（规则/锚点/算例原文直证，并与《太乙秘书》阳局七十二局逐局对拍）。');
  return { text: L.join('\n') };
}


export function yuguanText(ent, text) {
  const t = String(text || '');
  const wx = (t.match(/[金木水火土]/) || [])[0];
  const r = wx ? yuguanOf(wx) : null;
  const L = [];
  L.push('【玉管照神五行形】依《玉管照神局》五行形喜忌与相得五条，逐项照录。');
  if (r) L.push(`五行：${r.五行}｜喜形：${r.形}｜相得：似${r.五行}得${r.五行}${r.得}`);
  else {
    for (const [k, v] of Object.entries(YUGUAN_WUXING)) L.push(`${k}不嫌${v.形}；似${k}得${k}${v.得}`);
    L.push('可带五行查询（例：玉管照神 木）。');
  }
  L.push('口径：只作形相索引，不作现实吉凶建议。');
  L.push('证据档：B（原文五行形与相得五条直列）。');
  return { text: L.join('\n') };
}


export function shenxiangText(ent, text) {
  const t = String(text || '');
  const name = ['天府', '人府', '地府'].find((x) => t.includes(x));
  const r = name ? shenLiufuOf(name) : null;
  const L = [];
  L.push('【神相全编六府】依《神相全编》以天府、人府、地府为六府，逐府列部位、宜忌与主运。');
  if (r) L.push(`${r.府}：部位 ${r.部位}｜宜 ${r.宜}｜忌 ${r.忌}｜主 ${r.主}`);
  else {
    for (const x of SHEN_LIUFU) L.push(`${x.府}（${x.部位}）：宜 ${x.宜}；忌 ${x.忌}；主 ${x.主}`);
    L.push('可带府名查询（例：神相全编 天府）。');
  }
  L.push('口径：只作相法条文索引，不作现实吉凶建议；与《人伦大统赋》六府说并存。');
  L.push('证据档：B（原文三府宜忌直列）。');
  return { text: L.join('\n') };
}


export function qimenYuanText(ent, text) {
  const d = D(ent);
  if (!d) return { prompt: '请先填历元（公历日期），以日干支序查奇门三元。' };
  const gz = dayGzOf(d);
  const idx = daySexagenaryIndex(d.year, d.month, d.day);
  const r = qimenYuanOf(idx);
  const L = [];
  L.push('【奇门三元定例】依《奇门旨归》六甲三元定例，按日干支序定上中下元。');
  L.push(`历元：${d.year}-${String(d.month).padStart(2, '0')}-${String(d.day).padStart(2, '0')}，日柱 ${gz}（第 ${idx + 1} 位）`);
  L.push(`三元：${r.yuan}（十五日一块，每块前五上元、中五中元、后五下元；本块第 ${r.block + 1} 日）`);
  L.push('口径：六十甲子循环，五日一元、十五日一块；只作三元定位，不定局。');
  L.push('证据档：B（原文逐日列三元）。');
  return { text: L.join('\n') };
}


export function liurenYuejiangText(ent, text) {
  const t = String(text || '');
  const hit = YUEJIANG.find((x) => t.includes(x.将));
  const r = hit ? yuejiangOf(hit.将) : null;
  const L = [];
  L.push('【六壬十二月将】依《六壬心镜》十二月将名与所属支，逐项照录。');
  if (r) L.push(`月将：${r.将}｜所属支：${r.支}`);
  else {
    L.push(YUEJIANG.map((x) => `${x.将}${x.支}`).join('、'));
    L.push('可带月将查询（例：六壬十二月将 登明）。');
  }
  L.push('口径：只作月将名物索引，起课仍以六壬课式为准。');
  L.push('证据档：B（原文直列十二月将）。');
  return { text: L.join('\n') };
}


export function liurenChangshengText(ent, text) {
  const t = String(text || '');
  const gan = Object.keys(GAN_CHANGSHENG).find((g) => t.includes(g));
  const wx = ['木', '火', '金', '水', '土'].find((w) => t.includes(w));
  const r = gan ? changshengOf(gan) : wx ? changshengOf(wx) : null;
  const L = [];
  L.push('【六壬长生起例】依《六壬寻源》长生起例与五生四长生，分阴阳顺逆。');
  if (r && r.干) L.push(`天干：${r.干}（${r.阴阳}干，${r.行}行）｜长生：${r.长生}｜临官：${r.临官}`);
  else if (r && r.五行) L.push(`五行：${r.五行}｜四长生：${r.长生}`);
  else {
    L.push('十干长生：' + Object.entries(GAN_CHANGSHENG).map(([g, v]) => `${g}${v.长生}（${v.行}）`).join('、'));
    L.push('五行四长生：' + Object.entries(WUXING_CHANGSHENG).map(([w, z]) => `${w}${z}`).join('、'));
    L.push('可带天干或五行查询（例：六壬长生 甲）。');
  }
  L.push('口径：甲丙戊庚壬阳干顺行，乙丁己辛癸阴干逆行；临官取十干禄位；只作长生定位。');
  L.push('参证：《六壬拃河棹·长生图》「子辛寅丙戊，卯癸巳生庚；午中单乙木，壬水是生申；酉中丁己是，甲木亥宫轮」——十干长生 10/10 与 GAN_CHANGSHENG 相符，「刚干顺数，柔干逆数」与阴阳顺逆相符。');
  L.push('参证：《千里命稿·天干篇》逐干列「长生/临官」——十干长生 10/10、临官 10/10 与 GAN_CHANGSHENG 相符（底本庚干「长在在巳」讹字仅解析兼容，照录不改）。');
  L.push('证据档：B（原文长生起例与五生四长生直列；十干表以原书阴阳顺逆推齐；索引条目维持 B）。');
  return { text: L.join('\n') };
}


export function zhaijingText(ent, text) {
  const t = String(text || '');
  const q = t.includes('虚') && !t.includes('实') ? '虚' : t.includes('实') && !t.includes('虚') ? '实' : '';
  const r = zhaijingOf(q);
  const L = [];
  L.push('【宅经五虚五实】依《黄帝宅经》五虚五实，逐条照录。');
  if (q === '虚') L.push('五虚：' + WUXU.map((x) => `${x.序}.${x.条}`).join('；'));
  else if (q === '实') L.push('五实：' + WUSHI.map((x) => `${x.序}.${x.条}`).join('；'));
  else {
    L.push('五虚：' + WUXU.map((x) => `${x.序}.${x.条}`).join('；'));
    L.push('五实：' + WUSHI.map((x) => `${x.序}.${x.条}`).join('；'));
  }
  L.push('口径：只作宅法条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文五虚五实直列）。');
  return { text: L.join('\n') };
}


export function renshenText(ent, text) {
  const d = D(ent);
  if (!d) return { prompt: '请先填历元（公历日期），以日干日支查人神所在。' };
  const gz = dayGzOf(d);
  const r = renshenOf(gz[0], gz[1]);
  const L = [];
  L.push('【人神所在】依《玉匣記》日干、日支人神表，列当日人神所在。');
  L.push(`历元：${d.year}-${String(d.month).padStart(2, '0')}-${String(d.day).padStart(2, '0')}，日柱 ${gz}`);
  L.push(`日干 ${gz[0]} 人神：${r.干 || '—'}｜日支 ${gz[1]} 人神：${r.支 || '—'}`);
  L.push('口径：原文用以避针灸；此处只作条文索引，不作医疗建议。');
  L.push('证据档：B（原文两表直列；底本节录，逐日三十日表不全不收）。');
  return { text: L.join('\n') };
}


export function nayinText(ent, text) {
  const d = D(ent);
  const t = String(text || '');
  const m = t.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/);
  const gz = m ? m[0] : d ? dayGzOf(d) : null;
  const r = gz ? nayinOf(gz) : null;
  const L = [];
  L.push('【六十甲子纳音】依《五行精纪》六十甲子纳音表，两两一组共三十纳音；参《命理探源·六十花甲子纳音五行》。');
  if (r) L.push(`干支：${r.gz}｜同组：${r.pair}｜纳音：${r.nayin}`);
  L.push('三十纳音：' + Array.from({ length: 30 }, (_, i) => NAYIN_60[i]).join('、'));
  L.push('参证：《命理探源·六十花甲子纳音五行》三十组逐条 30/30 与本法相符（底本「白腊金」与通行「白蜡金」异体并存，照录注明）。');
  L.push('口径：底本异体字（白腊/砂中/金萡/桑拓）与通行写法并存；查干支取六十甲子序。');
  L.push('证据档：B（原文六十甲子纳音直列；索引条目维持 B）。');
  return { text: L.join('\n') };
}


export function zhaifaText(ent, text) {
  const t = String(text || '');
  const r = juOf(t);
  const L = [];
  L.push('【宅法举隅相局】依《宅法举隅》凭水立局，逐方列水与宅局对应。');
  if (r) L.push(`水在${r.方} → ${r.局}`);
  else {
    for (const [k, v] of Object.entries(JU_BY_WATER)) L.push(`水在${k} → ${v}`);
    L.push('可带水之方位查询（例：宅法举隅 南）。');
  }
  L.push('参校：《阳宅十书·論放水第七》「陽宅陰宅俱以水法取效……只凶方地支放水一差則以前諸法俱壞」（并参，主条仍依《宅法举隅》，未逐条对拍，证据档保持 B）。');
  L.push('口径：只作宅法条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文逐方列局直证）。');
  return { text: L.join('\n') };
}


export function zhaifaFangweiText(ent, text) {
  const t = String(text || '');
  const shan = Object.values(SHAN_GUA).flat().find((x) => t.includes(x));
  const r = shan ? fangweiOf(shan) : null;
  const L = [];
  L.push('【宅法举隅方位】依《宅法举隅》二十四山分隶八卦与洛书九星五行。');
  if (r) L.push(`山：${r.山}｜卦：${r.卦}｜洛书星：${r.星}｜五行：${r.五行}`);
  else {
    L.push('二十四山分隶：' + Object.entries(SHAN_GUA).map(([g, l]) => `${g}（${l.join('')}）`).join('、'));
    L.push('九星五行：' + Object.entries(GUA_STAR).map(([g, v]) => `${g}${v.星}${v.五行}`).join('、'));
    L.push('可带山名查询（例：宅法举隅方位 壬）。');
  }
  L.push('口径：只作方位条文索引，不作现实吉凶建议。');
  L.push('参证：《土司灯仪》九宫星君（震宫三绿、巽宫四碧、离宫九紫、坤宫二黑、兑宫七赤、乾宫六白、坎宫一白、艮宫八白、中宫五黄）宫位配星 9/9 相符，底本「三绿/四碧」与通行「三碧/四绿」碧绿互易照录；《黄箓九巵灯仪》九宫配卦 9/9（震三宫、巽四宫、离九宫、坤二宫、兑七宫、乾六宫、坎一宫、艮八宫、中五宫）与八卦纳支 8/8（震卯、巽辰巳、离午、坤申未、兑酉、乾戌亥、坎子、艮丑寅）相符。');
  L.push('参证（续）：《金锁玉关·论砂一白方/二黑方/三碧方/四绿方/六白方/七赤方/八白方/九紫方》后天坎壬子癸一白、坤未坤申二黑、震甲卯乙三碧、巽辰巽巳四绿、乾戌乾亥六白、兑庚酉辛七赤、艮丑艮寅八白、离丙午丁九紫——二十四山分隶八卦 8/8、九星配卦 8/8（中宫五黄未列）；《周易图·河图之数》九宫色彩 7/9 同通行（震三绿/巽四碧与通行三碧/四绿互易 2 异文，与土司灯仪同）；《淙山读周易》「一坎二坤三震四巽五中六乾七兑八艮九离」——九宫配卦 9/9。');
  L.push('参证（续二）：《周易杭氏学·河图洛书》九宫之色「一白，二黑，三碧，四绿，五黄，六白，七赤，八白，九紫」——九星色彩 9/9；《玄灵转经早朝行道仪》《玄灵转经午朝行道仪》《玄灵转经晚朝行道仪》合观：南离九紫、东北艮位八白、西兑、西北乾位六白、申宫五黄、东南巽位四碧、东震三绿、西南坤位二黑、北坎一白——外八宫配卦 8/8 与 STAR_META 相符，九星色 8/9（西兑缺七赤），底本「申宫五黄」与通行中宫异说照录不并入。');
  L.push('参证（续三）：《地理辨惑·二十一问》「其言后天也，坎一，坤二，震三，为上元三运，巽四，中五，干六，为中元三运，兑七，艮八，离九，为下元三运」——九宫配卦 9/9（底本「干」即「乾」）；《地理辨惑·二十六问》一白、二黑、三碧、四绿、六白、七赤、八白、九紫、五黄——九星色彩 9/9；三元九运管年（一白160年/二黑140年/三碧120年等）与通行二十年一运异说并存不并入，无二十四山全表。');
  L.push('证据档：B（原文直列二十四山分隶与九星五行）。');
  return { text: L.join('\n') };
}


export function sanyuanLongText(ent, text) {
  const t = String(text || '');
  const zhi = ['子', '午', '卯', '酉', '辰', '戌', '丑', '未', '寅', '申', '巳', '亥'].find((z) => t.includes(z));
  const r = zhi ? sanyuanLongOf(zhi) : null;
  const L = [];
  L.push('【地理古镜歌三元龙】依《地理古镜歌》十二支三元：天元、地元、人元。');
  if (r) L.push(`地支：${r.支}｜三元：${r.元}`);
  else {
    for (const [k, list] of Object.entries(SANYUAN_LONG)) L.push(`${k}：${list.join('、')}`);
    L.push('可带地支查询（例：地理古镜歌 子）。');
  }
  L.push('口径：原文此节只列十二支；八干四维不补；只作归类索引。');
  L.push('证据档：B（原文三句直列）。');
  return { text: L.join('\n') };
}


export function zhaifaXingText(ent, text) {
  const t = String(text || '');
  const bad = ZHAI_XIONG.find((x) => t.includes(x.名));
  const L = [];
  L.push('【宅法举隅相形】依《宅法举隅》相形宜忌与五凶式，逐条照录。');
  if (bad) L.push(`${bad.名}：${bad.形}`);
  else if (t.includes('凶')) {
    L.push('五凶式：' + ZHAI_XIONG.map((x) => `${x.名}（${x.形}）`).join('；'));
  } else {
    L.push('相形宜：' + ZHAI_YI.join('；'));
    L.push('五凶式：' + ZHAI_XIONG.map((x) => `${x.名}（${x.形}）`).join('；'));
  }
  L.push('参校：《阳宅十书·論宅外形第一》「人之居處宜以大地山河為主，其來脈氣勢最大，關係人禍福，最為切要」（并参，主条仍依《宅法举隅》，未逐条对拍，证据档保持 B）。');
  L.push('口径：只作宅法条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文相形条文与凶式名目直列）。');
  return { text: L.join('\n') };
}


export function yuxiajiRijiText(ent, text) {
  const d = D(ent);
  if (!d) return { prompt: '请先填历元（公历日期），以农历月日、日柱与年干查玉匣日忌。' };
  const h = ent && ent.time ? ent.time.hour : null;
  const ygz = yearSexagenary(d.year, d.month, d.day, h);
  const dgz = dayGzOf(d);
  const lu = solarToLunisolar(d.year, d.month, d.day);
  const r = yuxiajiRijiOf(lu ? lu.m : 0, lu ? lu.d : 0, dgz, ygz[0]);
  const L = [];
  L.push('【玉匣日忌】依《玉匣記》火星日、长短星日、九土鬼日、上朔日四表，逐项核对。');
  L.push(`历元：${d.year}-${String(d.month).padStart(2, '0')}-${String(d.day).padStart(2, '0')}，农历 ${lu.y} 年 ${lu.text}，日柱 ${dgz}，年干 ${ygz[0]}`);
  L.push(`火星日：${r.火星日 ? '是' : '否'}｜长短星日：${r.长短星日 ? '是' : '否'}｜九土鬼日：${r.九土鬼日 ? '是' : '否'}｜上朔日：${r.上朔日 ? '是' : '否'}`);
  L.push('口径：四表按农历月/日、日干支、年干核对；只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文四表直列）。');
  return { text: L.join('\n') };
}


export function tiandeText(ent, text) {
  const d = D(ent);
  const t = String(text || '');
  const lu = d ? solarToLunisolar(d.year, d.month, d.day) : null;
  const m = lu ? lu.m : null;
  const r = m ? tiandeOfMonth(m) : null;
  const L = [];
  L.push('【玉照天德】依《玉照定真经》注十二月天德与天德合取法。');
  if (r) {
    L.push(`月份：农历 ${m} 月｜天德：${r.de}｜天德合：${r.he || '—'}（${r.heNote}）`);
  } else {
    L.push('十二月天德：' + Object.entries(TIANDE_MONTH).map(([k, v]) => `${k}月${v}`).join('、'));
  }
  L.push('参证：《星学大成·论天德贵人歌》「正丁二坤宫三壬四辛同五干六甲上七癸八寅同九丙十居乙子巽丑庚中」——十二月天德与玉照表 11/12 同（「五干」即「五乾」），底本八月作「寅」与玉照「艮」异文，照录不并入。');
  L.push('口径：天德为干取五合干，为支取六合支；四维之合原注未逐月明列，不强补。');
  L.push('证据档：B（原文十二月天德直列）。');
  return { text: L.join('\n') };
}


export function daozhangText(ent, text) {
  const t = String(text || '');
  const r = daozhangOf(t);
  const L = [];
  L.push('【葬法倒杖十二法】依《葬法倒杖》倒杖名目与要义，逐项照录。');
  if (r) L.push(`${r.名}：${r.要}`);
  else {
    for (const x of DAOZHANG) L.push(`${x.名}：${x.要}`);
    L.push('可带法名查询（例：倒杖十二法 顺杖）。');
  }
  L.push('口径：底本节录存十一法，第十二法原缺不收；只作条文索引。');
  L.push('证据档：B（原文名目与要义直列）。');
  return { text: L.join('\n') };
}


export function sijingText(ent, text) {
  const t = String(text || '');
  const shan = Object.values(SIJING).flat().find((x) => t.includes(x + '山') || t.includes(x));
  const r = shan ? sijingOf(shan) : null;
  const L = [];
  L.push('【青囊序四经五行】依《青囊序》外篇四经五行：二十四山分金木水火。');
  if (r) L.push(`山向：${r.山}｜四经五行：${r.五行}`);
  else {
    for (const [k, list] of Object.entries(SIJING)) L.push(`${k}：${list.join('、')}`);
    L.push('可带山向查询（例：青囊序 子山）。');
  }
  L.push('口径：只作山向归类，不作现实吉凶建议。');
  L.push('证据档：B（原文四经五行直列）。');
  return { text: L.join('\n') };
}


export function rudiyanText(ent, text) {
  const t = String(text || '');
  const shui = ['坤', '乾', '巽', '卯', '午', '子', '酉', '艮'].find((x) => t.includes(x + '水') || t.includes(x));
  const r = shui ? xiangOfShui(shui) : null;
  const L = [];
  L.push('【入地眼阴阳配向】依《入地眼全书》水与向八卦夫妇相配，逐路照录。');
  if (r) L.push(`来水：${r.水}｜立向：${r.向}`);
  else {
    L.push(SHUI_XIANG.map(([a, b]) => `${a}水来，立${b}向`).join('；'));
    L.push('可带来水查询（例：入地眼 坤水）。');
  }
  L.push('口径：只作水向配属索引，不作现实吉凶建议。');
  L.push('证据档：B（原文八路水向直列）。');
  return { text: L.join('\n') };
}


export function xingxinText(ent, text) {
  const t = String(text || '');
  const hit = [...JI_GE, ...XIONG_GE].find((x) => t.includes(x));
  const r = hit ? geOf(hit) : null;
  const L = [];
  L.push('【地理醒心录龙虎十格】依《地理醒心录》龙虎十吉格、十凶格名目，逐项照录。');
  if (r) L.push(`${r.类}：${r.格}`);
  else if (t.includes('吉')) L.push('十吉格：' + JI_GE.join('、'));
  else if (t.includes('凶')) L.push('十凶格：' + XIONG_GE.join('、'));
  else {
    L.push('十吉格：' + JI_GE.join('、'));
    L.push('十凶格：' + XIONG_GE.join('、'));
  }
  L.push('口径：只作峦头格名索引，不作现实吉凶建议。');
  L.push('证据档：B（原文十格名目直列）。');
  return { text: L.join('\n') };
}


export function wulongText(ent, text) {
  const t = String(text || '');
  const long = ['亥', '辛', '午', '巽', '卯'].find((x) => t.includes(x));
  const r = long ? wulongOf(long) : null;
  const L = [];
  L.push('【入地眼五龙难下】依《入地眼全书》二十四龙中五龙难下，列左右兼位。');
  if (r) L.push(`龙位：${r.龙}｜左兼：${r.左}｜右兼：${r.右}`);
  else {
    for (const [k, v] of Object.entries(WULONG)) L.push(`${k}龙：左${v.左}右${v.右}`);
    L.push('可带龙位查询（例：入地眼五龙 亥）。');
  }
  L.push('口径：只作龙位条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文五龙左右直列）。');
  return { text: L.join('\n') };
}


export function yuzhaoText(ent, text) {
  const d = D(ent);
  let stems = '';
  if (d) {
    const chart = fourPillarsChart({ y: d.year, m: d.month, d: d.day, h: ent && ent.time ? ent.time.hour : 0, minute: ent && ent.time ? ent.time.minute || 0 : 0 });
    stems = [chart.pillars.年.干支, chart.pillars.月.干支, chart.pillars.日.干支, chart.pillars.时.干支].map((g) => g[0]).join('');
  }
  const r = stems ? yinyangOf(stems) : null;
  const L = [];
  L.push('【玉照四阳阴覆】依《玉照定真经》四柱天干阴阳计数，判四阳俱立、阴覆全逢。');
  if (r) L.push(`四柱天干：${r.干}｜阳 ${r.阳}｜阴 ${r.阴}｜格：${r.格}`);
  else L.push('请输入有效历元；或直接查询「四阳俱立」「阴覆全逢」。');
  L.push('口径：阳干甲丙戊庚壬，阴干乙丁己辛癸；按原注四柱阴阳盛衰取格，只作条文索引。');
  L.push('证据档：B（原文与注直列）。');
  return { text: L.join('\n') };
}


export function zangshuText(ent, text) {
  const t = String(text || '');
  const hit = [...Object.keys(SI_SHOU), ...SI_SHI, ...WU_HAI].find((x) => t.includes(x));
  const r = hit ? zangshuOf(hit) : null;
  const L = [];
  L.push('【葬书四势五害】依《葬书》四势、五害与四兽吉形，逐项照录。');
  if (r) {
    if (r.兽) L.push(`${r.兽}：${r.吉形}`);
    else if (r.势) L.push(`四势：${r.势}`);
    else L.push(`五害：${r.害}`);
  } else {
    L.push('四势：' + SI_SHI.join('、'));
    L.push('五害：' + WU_HAI.join('、'));
    L.push('四兽吉形：' + Object.entries(SI_SHOU).map(([k, v]) => `${k}${v}`).join('、'));
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列四势五害与四兽吉形）。');
  return { text: L.join('\n') };
}


export function shiguanText(ent, text) {
  const t = String(text || '');
  const r = shiguanOf(t);
  const L = [];
  L.push('【神相全编十观】依《神相全编》十观名目，逐观照录。');
  if (r) L.push(`第${r.序}观：${r.名}`);
  else {
    L.push('十观：' + SHIGUAN.map((x) => `${x.序}.${x.名}`).join('；'));
    L.push('可带观序或观名查询（例：神相十观 6 / 取五官六府）。');
  }
  L.push('口径：底本节录存前九观，第十观原缺不收；只作条目索引。');
  L.push('证据档：B（原文观目直列）。');
  return { text: L.join('\n') };
}


export function liuzhuangText(ent, text) {
  const t = String(text || '');
  const hit = [...Object.keys(WUXING_PARTS), ...Object.keys(LZ_WUGUAN), ...Object.keys(LZ_LIUFU)].find((x) => t.includes(x));
  const r = hit ? liuzhuangOf(hit) : null;
  const L = [];
  L.push('【柳庄五行贵贱】依《柳庄相法》面部五行分属与五官六府，逐项照录。');
  if (r) {
    if (r.五行) L.push(`${r.部位}：${r.五行}`);
    else if (r.官) L.push(`${r.五官}：${r.官}`);
    else L.push(`${r.府}：${r.部位}`);
  } else {
    L.push('五行部位：' + Object.entries(WUXING_PARTS).map(([k, v]) => `${k}${v}`).join('、'));
    L.push('五官：' + Object.entries(LZ_WUGUAN).map(([k, v]) => `${k}${v}`).join('、'));
    L.push('六府：' + Object.entries(LZ_LIUFU).map(([k, v]) => `${k}${v}`).join('、'));
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列五行部位与五官六府）。');
  return { text: L.join('\n') };
}


export function tianyuanText(ent, text) {
  const t = String(text || '');
  const fang = ['离', '坤', '兑', '巽', '乾', '艮', '震', '坎'].find((x) => t.includes(x));
  const r = fang ? tianyuanOf(fang) : null;
  const L = [];
  L.push('【天元五歌三元方位】依《天元五歌》上元、下元方位归类。');
  if (r) L.push(`方位：${r.方}｜元：${r.元}`);
  else {
    for (const [k, list] of Object.entries(SANYUAN_FANG)) L.push(`${k}：${list.join('、')}`);
    L.push('可带方位查询（例：天元五歌 离）。');
  }
  L.push('口径：只作方位归类，不作现实吉凶建议。');
  L.push('证据档：B（原文直列上元下元四卦）。');
  return { text: L.join('\n') };
}


export function tieguandaoText(ent, text) {
  const t = String(text || '');
  const part = ['天', '人', '地'].find((x) => t.includes(x));
  const r = part ? sancaiOf(part) : null;
  const L = [];
  L.push('【神相铁关刀相气三才】依《神相铁关刀·相气秘诀》气色虚实与三才部位。');
  if (r) L.push(`三才：${r.才}｜部位：${r.部位}`);
  else {
    L.push('气色：' + QI_SE.map(([k, x, y]) => `${k}属${x}，${y}`).join('；'));
    L.push('三才：' + Object.entries(SANCAI).map(([k, v]) => `${k}——${v}`).join('；'));
    L.push('可带三才查询（例：神相铁关刀 天）。');
  }
  L.push('口径：只作文本索引，不作现实吉凶建议。');
  L.push('证据档：B（原文相气秘诀直列）。');
  return { text: L.join('\n') };
}


export function gongduText(ent, text) {
  const t = String(text || '');
  const hit = [...MOLES_GOOD, ...MOLES_BAD, ...Object.keys(MOLE_TYPES)].find((x) => t.includes(x));
  const r = hit ? gongduOf(hit) : null;
  const L = [];
  L.push('【公笃相法痣相】依《公笃相法》面痣身痣宜忌与痣记斑形态，逐项照录。');
  if (r) {
    if (r.类 === '形态') L.push(`${r.形}：${r.释}`);
    else L.push(`${r.类}：${r.部位}`);
  } else {
    L.push('吉痣：' + MOLES_GOOD.join('、'));
    L.push('凶痣：' + MOLES_BAD.join('、'));
    L.push('形态：' + Object.entries(MOLE_TYPES).map(([k, v]) => `${v}为${k}`).join('；'));
  }
  L.push('口径：只作文本索引，不作医疗或现实吉凶建议。');
  L.push('证据档：B（原文痣相宜忌直列）。');
  return { text: L.join('\n') };
}


export function shengqiText(ent, text) {
  const t = String(text || '');
  const zhi = Object.keys(SHENGQI).find((x) => t.includes(x + '日') || t.includes(x + '支') || t.includes(x)) || null;
  const r = zhi ? shengqiOf(zhi) : null;
  const L = [];
  L.push('【玉照生气】依《玉照定真经》注三合生气方。');
  if (r) L.push(`三合支：${r.支}｜生气方：${r.生气}`);
  else {
    L.push('亥卯未→亥；申子辰→申；巳酉丑→巳；寅午戌→寅');
    L.push('可带地支查询（例：玉照生气 亥）。');
  }
  L.push('口径：只作归类索引，不作现实吉凶建议。');
  L.push('证据档：B（原注直列四组三合生气）。');
  return { text: L.join('\n') };
}


export function yangzhaiText(ent, text) {
  const t = String(text || '');
  const r = wuyaoOf(t);
  const L = [];
  L.push('【阳宅指南五要诀】依《阳宅指南》五要诀名目与首句要义，逐项照录。');
  if (r) L.push(`第${r.序}要诀：${r.名}——${r.诀}`);
  else {
    for (const x of WU_YAO) L.push(`第${x.序}要诀 ${x.名}：${x.诀}`);
    L.push('可带序或名查询（例：阳宅指南 三 / 看生向）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文五要诀直列）。');
  return { text: L.join('\n') };
}


export function zhoubiText(ent, text) {
  const t = String(text || '');
  const nums = (t.match(/\d+/g) || []).map(Number).filter((n) => n > 0);
  const r = nums.length >= 2 ? gouguOf(nums[0], nums[1]) : null;
  const L = [];
  L.push('【周髀算经勾股】依《周髀算经》「句广三，股修四，径隅五」及句股各自乘并而开方除之术。');
  if (r) L.push(`句 ${r.句}，股 ${r.股} → 弦 ${r.弦整 != null ? r.弦整 : r.弦.toFixed(4)}`);
  else {
    L.push('原文例：句三股四弦五；句六股八弦十。');
    L.push('可给两数查询（例：周髀算经 6 8）。');
  }
  L.push('口径：句股各自乘，并而开方除之；只作算术演示。');
  L.push('证据档：B（原文直列勾三股四弦五与开方之术）。');
  return { text: L.join('\n') };
}


export function rigaoText(ent, text) {
  const r = rigaoOf();
  const L = [];
  L.push('【周髀日高术】依《周髀算经》日高术：表高八尺、表间二千里、影差二寸、前影六尺为率。');
  L.push(`日下：${r.日下里} 里｜日高：${r.日高里} 里｜邪至日：${r.邪至日里} 里｜日径：${r.日径里} 里`);
  L.push('口径：日下 = 前影寸 × 表间 ÷ 影差；日高 = 表高寸 × 表间 ÷ 影差；邪至日以勾股开方；日径 = 空径 × 邪至日 ÷ 竹长。');
  L.push('证据档：B（原文算例与术文直列）。');
  return { text: L.join('\n') };
}


export function zhaifaWuyaoText(ent, text) {
  const t = String(text || '');
  const r = zhaiWuyaoOf(t);
  const L = [];
  L.push('【宅法举隅五要】依《宅法举隅》自序相宅五要：地、门、衢、峤、隅空。');
  if (r) L.push(`第${r.序}要：${r.名}`);
  else {
    L.push('五要：' + ZHAI_WU_YAO.map((x) => `${x.序}.${x.名}`).join('；'));
    L.push('可带名目查询（例：宅法举隅五要 门）。');
  }
  L.push('口径：只作条目索引，不作现实吉凶建议。');
  L.push('证据档：B（原文五要直列）。');
  return { text: L.join('\n') };
}


export function cuiguanShenText(ent, text) {
  const t = String(text || '');
  const hit = [...SI_SHEN, ...BA_JIANG, ...Object.keys(SAN_HUO), ...SAN_YANG].find((x) => t.includes(x));
  const r = hit ? cuiguanShenOf(hit) : null;
  const L = [];
  L.push('【催官四神八将】依《催官篇》四神、八将、三火三阳，逐项照录。');
  if (r) L.push(`${r.类}：${r.字}${r.名 ? '（' + r.名 + '）' : ''}`);
  else {
    L.push('四神：' + SI_SHEN.join('、'));
    L.push('八将：' + BA_JIANG.join('、'));
    L.push('三火：' + Object.entries(SAN_HUO).map(([k, v]) => `${k}${v}`).join('、'));
    L.push('三阳：' + SAN_YANG.join('、'));
  }
  L.push('口径：只作名物索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列四神八将三火三阳）。');
  return { text: L.join('\n') };
}


export function moleyingText(ent, text) {
  const t = String(text || '');
  const r = yingOf(t);
  const L = [];
  L.push('【公笃相法痣应】依《公笃相法》痣位上应下口诀，逐项照录。');
  if (r) L.push(`痣位：${r.痣位}｜相应：${r.相应}`);
  else {
    for (const [k, v] of Object.entries(YING)) L.push(`${k}应${v}`);
    L.push('可带痣位查询（例：公笃痣应 额）。');
  }
  L.push('口径：只作文本索引，不作医疗或现实吉凶建议。');
  L.push('证据档：B（原文口诀直列）。');
  return { text: L.join('\n') };
}


export function sanqiText(ent, text) {
  const d = D(ent);
  let stems = '';
  if (d) {
    const chart = fourPillarsChart({ y: d.year, m: d.month, d: d.day, h: ent && ent.time ? ent.time.hour : 0, minute: ent && ent.time ? ent.time.minute || 0 : 0 });
    stems = [chart.pillars.年.干支, chart.pillars.月.干支, chart.pillars.日.干支, chart.pillars.时.干支].map((g) => g[0]).join('');
  }
  const r = stems ? sanqiOf(stems) : null;
  const L = [];
  L.push('【三命通会三奇】依《三命通会·论三奇》天上三奇甲戊庚、地下三奇乙丙丁、人中三奇壬癸辛。');
  if (r) L.push(`四柱天干：${r.天干}｜三奇：${r.类}${r.干 ? '（' + r.干 + '）' : ''}`);
  else L.push('请输入有效历元。');
  L.push('口径：原文重顺布，按四柱天干顺排检；逆序不计。只作条文索引。');
  L.push('证据档：B（原文三奇诗句直列）。');
  return { text: L.join('\n') };
}


export function yuedeText(ent, text) {
  const t = String(text || '');
  const zhi = Object.keys(YUEDE).find((x) => t.includes(x + '月') || t.includes(x)) || null;
  const r = zhi ? yuedeOf(zhi) : null;
  const L = [];
  L.push('【三命通会月德】依《三命通会》论天月德，三合月配月德与月德合。');
  if (r) L.push(`月支：${r.支}｜月德：${r.月德}｜月德合：${r.月德合}`);
  else {
    L.push('申子辰→壬（合丁）；亥卯未→甲（合己）；寅午戌→丙（合辛）；巳酉丑→庚（合乙）');
    L.push('可带月支查询（例：三命月德 午）。');
  }
  L.push('参证：《星学大成·论月德贵人/论月合》「寅午戌月德在丙，申子辰月德在壬，亥卯未月德在甲，巳酉丑月德在庚」「寅午戌月在辛，申子辰月在丁，亥卯未月在己，巳酉丑月在乙」——月德 4/4、月合 4/4 与三命通会表相符。');
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文月德与月德合直列）。');
  return { text: L.join('\n') };
}


export function yuejiText(ent, text) {
  const d = D(ent);
  if (!d) return { prompt: '请先填历元（公历日期），按农历月日查月忌与杨公忌。' };
  const lu = solarToLunisolar(d.year, d.month, d.day);
  const r = lu ? yuejiOf(lu.m, lu.d) : null;
  const L = [];
  L.push('【玉匣月忌】依《玉匣記》月忌日与杨公忌日两表，按农历月日核对。');
  if (lu && r) L.push(`农历：${lu.y} 年 ${lu.text}｜月忌日：${r.月忌日 ? '是' : '否'}｜杨公忌日：${r.杨公忌日 ? '是' : '否'}`);
  L.push('口径：月忌日初五、十四、二十三；杨公忌日按月列日；只作条文索引。');
  L.push('证据档：B（原文月忌歌与杨公忌日表直列）。');
  return { text: L.join('\n') };
}


export function baijiText(ent, text) {
  const d = D(ent);
  if (!d) return { prompt: '请先填历元（公历日期），以日干日支查彭祖百忌。' };
  const gz = dayGzOf(d);
  const r = baijiOf(gz[0], gz[1]);
  const L = [];
  L.push('【玉匣彭祖百忌】依《玉匣記》彭祖百忌十干、十二支日忌，逐项照录。');
  L.push(`日柱：${gz}｜${gz[0]}日：${r.干忌 ? r.干忌.join('，') : '—'}｜${gz[1]}日：${r.支忌 ? r.支忌.join('，') : '—'}`);
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文十干十二支百忌直列）。');
  return { text: L.join('\n') };
}


export function shenhaoText(ent, text) {
  const d = D(ent);
  if (!d) return { prompt: '请先填历元（公历日期），按农历月与日支查神号鬼哭日。' };
  const lu = solarToLunisolar(d.year, d.month, d.day);
  const gz = dayGzOf(d);
  const r = lu ? shenhaoOf(lu.m, gz[1]) : null;
  const L = [];
  L.push('【玉匣神号鬼哭】依《玉匣記》神号日、鬼哭日两表，按农历月与日支核对。');
  if (lu && r) L.push(`农历：${lu.y} 年 ${lu.text}，日支 ${gz[1]}｜神号日：${r.神号日 ? '是' : '否'}｜鬼哭日：${r.鬼哭日 ? '是' : '否'}`);
  L.push('口径：两表按农历月取对应日支；只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文两表直列）。');
  return { text: L.join('\n') };
}


export function renshenShiText(ent, text) {
  const t = String(text || '');
  const zhi = Object.keys(RENSHEN_SHI).find((x) => t.includes(x + '时') || t.includes(x)) || null;
  const r = zhi ? renshenShiOf(zhi) : null;
  const L = [];
  L.push('【人神所在时】依《玉匣記》十二时人神所在部位，逐项照录。');
  if (r) L.push(`${r.时}时：人神在${r.部位}`);
  else {
    L.push(Object.entries(RENSHEN_SHI).map(([k, v]) => `${k}时${v}`).join('、'));
    L.push('可带时支查询（例：人神时 子）。');
  }
  L.push('口径：只作针灸避忌索引，不作医疗建议。');
  L.push('证据档：B（原文十二时表直列）。');
  return { text: L.join('\n') };
}


export function tianfanText(ent, text) {
  const d = D(ent);
  if (!d) return { prompt: '请先填历元（公历日期），按农历月与时辰支查天翻地覆时。' };
  const lu = solarToLunisolar(d.year, d.month, d.day);
  const h = ent && ent.time ? ent.time.hour : 0;
  const zhi = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'][Math.floor((h + 1) / 2) % 12];
  const r = lu ? tianfanOf(lu.m, zhi) : null;
  const L = [];
  L.push('【玉匣天翻地覆时】依《玉匣記》十二月天翻地覆时，按月核对时辰。');
  if (lu && r) L.push(`农历 ${lu.y} 年 ${lu.text}｜月支：${r.月}月｜时辰：${r.时支}时｜忌时：${r.时.join('、')}时｜命中：${r.命中 ? '是' : '否'}`);
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文十二月时辰表直列）。');
  return { text: L.join('\n') };
}


export function siliText(ent, text) {
  const d = D(ent);
  if (!d) return { prompt: '请先填历元（公历日期），以节气前一日查四离四绝。' };
  const r = siliOf(d.year, d.month, d.day);
  const L = [];
  L.push('【玉匣四离四绝】依《玉匣記》四离、四绝各节气前一日。');
  L.push(`日期：${d.year}-${String(d.month).padStart(2, '0')}-${String(d.day).padStart(2, '0')}｜四离：${r.四离 || '否'}｜四绝：${r.四绝 || '否'}`);
  L.push('四离：春分、秋分、夏至、冬至前一日；四绝：立春、立夏、立秋、立冬前一日。');
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文四离四绝直列）。');
  return { text: L.join('\n') };
}


export function tanbingText(ent, text) {
  const d = D(ent);
  if (!d) return { prompt: '请先填历元（公历日期），按农历日与日柱查四不详、探病忌。' };
  const lu = solarToLunisolar(d.year, d.month, d.day);
  const gz = dayGzOf(d);
  const r = lu ? tanbingOf(lu.d, gz) : null;
  const L = [];
  L.push('【玉匣探病与上官忌】依《玉匣記》四不详日与探病忌日两目，逐项核对。');
  if (lu && r) L.push(`农历：${lu.y} 年 ${lu.text}，日柱 ${gz}｜四不详日：${r.四不详日 ? '是' : '否'}｜探病忌日：${r.探病忌日 ? '是' : '否'}`);
  L.push('口径：四不详日为农历初四、初七、十六、十九、二十八；探病忌日为壬寅、壬午、庚午、甲寅、乙卯、己卯。');
  L.push('证据档：B（原文歌诀直列）。');
  return { text: L.join('\n') };
}


export function yilongText(ent, text) {
  const t = String(text || '');
  const r = yilongOf(t);
  const L = [];
  L.push('【疑龙十问】依《疑龙经》十问标题，逐项照录。');
  if (r) L.push(`第${r.序}问：${r.问}`);
  else {
    L.push(SHI_WEN.map((x) => `${x.序}.${x.问}`).join('；'));
    L.push('可带问序查询（例：疑龙十问 六）。');
  }
  L.push('口径：只作条目索引，不作现实吉凶建议。');
  L.push('证据档：B（原文十问标题直列）。');
  return { text: L.join('\n') };
}


export function ershisishaText(ent, text) {
  const t = String(text || '');
  const r = ershisishaOf(t);
  const L = [];
  L.push('【葬法倒杖二十四砂】依《葬法倒杖》附二十四砂葬法名目与首句要义，逐项照录。');
  if (r) L.push(`${r.名}：${r.要}`);
  else {
    for (const x of ERSHISISHA) L.push(`${x.名}：${x.要}`);
    L.push('可带砂法名查询（例：二十四砂 担伞）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文名目与要义直列）。');
  return { text: L.join('\n') };
}


export function shunniText(ent, text) {
  const L = [];
  L.push('【玉匣四顺四逆】依《玉匣記》四顺、四逆日，逐项照录。');
  L.push('四顺：' + Object.entries(SHUN).map(([k, v]) => `${k}${v}`).join('、'));
  L.push('四逆：' + Object.entries(NI).map(([k, v]) => `${k}${v}`).join('、'));
  L.push('口径：只作条文索引，不作现实出行建议。');
  L.push('证据档：B（原文四顺四逆直列）。');
  return { text: L.join('\n') };
}


export function miemoText(ent, text) {
  const t = String(text || '');
  const season = ['春', '夏', '秋', '冬'].find((x) => t.includes(x)) || null;
  const r = season ? miemoOf(season) : null;
  const L = [];
  L.push('【玉匣灭没日】依《玉匣記》四季灭没宿，逐季照录。');
  if (r) L.push(`${r.季}：灭没宿 ${r.宿}`);
  else {
    L.push(Object.entries(MIEMO).map(([k, v]) => `${k}${v}`).join('、'));
    L.push('可带季节查询（例：灭没日 夏）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文四季灭没直列）。');
  return { text: L.join('\n') };
}


export function shuihenText(ent, text) {
  const t = String(text || '');
  const L = [];
  L.push('【玉匣水痕日】依《玉匣記》大月、小月水痕日，逐项照录。');
  L.push('大月：' + SHUIHEN.大月.join('、'));
  L.push('小月：' + SHUIHEN.小月.join('、'));
  L.push('口径：忌造酒、合酱；只作条文索引。');
  L.push('证据档：B（原文水痕日表直列）。');
  return { text: L.join('\n') };
}


export function yuguanShenText(ent, text) {
  const t = String(text || '');
  const r = yuguanShenOf(t);
  const L = [];
  L.push('【玉管照神相神】依《玉管照神局》相神四目，逐项照录。');
  if (r) L.push(`${r.名}：${r.诀}`);
  else {
    for (const x of SHEN_RULES) L.push(`${x.名}：${x.诀}`);
    L.push('可带条目查询（例：玉管相神 深浅）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文相神直列）。');
  return { text: L.join('\n') };
}


export function jianchuBaijiText(ent, text) {
  const t = String(text || '');
  const r = jianchuBaijiOf(t);
  const L = [];
  L.push('【玉匣建除百忌】依《玉匣記》十二建除日宜忌，逐项照录。');
  if (r) L.push(`${r.建除}日：${r.宜忌}`);
  else {
    for (const [k, v] of Object.entries(JIANCHU)) L.push(`${k}日：${v}`);
    L.push('可带建除名查询（例：建除百忌 建）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文十二建除直列）。');
  return { text: L.join('\n') };
}


export function yangzhaiSanyuanText(ent, text) {
  const t = String(text || '');
  const r = sanyuanShuiOf(t);
  const L = [];
  L.push('【阳宅指南三元水方】依《阳宅指南》上元、中元、下元水方，逐项照录。');
  if (r) L.push(`${r.元}：${r.方}（${r.卦}）`);
  else {
    for (const [k, v] of Object.entries(SANYUAN_SHUI)) L.push(`${k}：${v.方}（${v.卦}）`);
    L.push('可带元名查询（例：阳宅三元 上元）。');
  }
  L.push('口径：唯一处原文作「干异与中宫」，按乾巽中宫释；只作条文索引。');
  L.push('证据档：B（原文三元水方直列）。');
  return { text: L.join('\n') };
}


export function zhenfuText(ent, text) {
  const t = String(text || '');
  const nums = (t.match(/\d+/g) || []).map(Number);
  const r = nums.length ? zhenfuOf(nums[nums.length - 1]) : null;
  const L = [];
  L.push('【镇宅灵符七十二道】依《太上秘法镇宅灵符》七十二道符目，逐条照录。');
  if (r) L.push(`第${r.序}道：${r.符目}`);
  else {
    L.push(FU72.map((x, i) => `${i + 1}. ${x}`).join('\n'));
    L.push('可带序号查询（例：镇宅灵符 12）。');
  }
  L.push('参校：《阳宅十书·論符鎮第十》「若宅兆既凶，又歲月難待，惟符鎮一法可保平安」（并参，主条仍依《太上秘法镇宅灵符》，未逐条对拍，证据档保持 B）。');
  L.push('口径：只作符目索引，不作现实用途；配套符式由 SVG 代码绘制。');
  L.push('证据档：B（原文符目直列）。');
  return { text: L.join('\n') };
}


export function zhenfuGongText(ent, text) {
  const t = String(text || '');
  const r = zhenfuGongOf(t);
  const L = [];
  L.push('【镇宅符供养日】依《太上秘法镇宅灵符》每月圣降日与忌食名录，逐项照录。');
  if (r) L.push(`条目：${r.日 || r.忌食}`);
  else {
    L.push('圣降日：' + SHENGJIANG.join('、'));
    L.push('忌食：' + JISHI.join('、'));
    L.push('可带日期或食物查询（例：镇宅供养 七月初七）。');
  }
  L.push('口径：只作条文索引，不作现实用途。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function tianyiText(ent, text) {
  const t = String(text || '');
  const gan = Object.keys(TIANYI).find((x) => t.includes(x)) || null;
  let g = gan;
  if (!g) {
    const d = D(ent);
    if (d) {
      const chart = fourPillarsChart({ y: d.year, m: d.month, d: d.day, h: ent && ent.time ? ent.time.hour : 0, minute: ent && ent.time ? ent.time.minute || 0 : 0 });
      g = chart.pillars.日.干支[0];
    }
  }
  const r = g ? tianyiOf(g) : null;
  const L = [];
  L.push('【三命通会天乙贵人】依《三命通会》天乙贵人诗，日干查二支。');
  if (r) L.push(`干：${r.干}｜天乙贵人：${r.贵人.join('、')}`);
  else {
    for (const [k, v] of Object.entries(TIANYI)) L.push(`${k}：${v.join('、')}`);
    L.push('可带天干查询（例：天乙贵人 甲）。');
  }
  L.push('参证：《李虚中命书》「甲戊庚得乙丑癸未，乙得庚子戊申，己得丙子甲申，丙丁得丁酉乙亥，壬癸得乙卯癸巳，六辛得丙寅戊午是也」——十天干天乙贵人二支 10/10 与 TIANYI 相符。');
  L.push('参证（续二）：《星学大成·论玉堂》昼贵人诗「甲戊庚兮是牛乡，乙己防兮丙猪方，丁猪壬癸居蛇位，穴辛逢马贵为阳」、夜贵人诗「甲戊庚兮居羊地，乙己在猴丙丁鸡，辛遇虎穴壬癸兎，此是夜中贵人梯」——阳贵/阴贵各 10/10 与 TIANYI 二支同表（底本「乙己防」「穴辛」OCR 讹字仅解析兼容，当作「乙己鼠」「六辛」）。');
  L.push('参证（续）：《六壬兵占·贵人歌》「甲戊庚牛羊丑未，乙己鼠猴乡子申，丙丁猪鸡位亥酉，壬癸蛇兔藏巳卯，六壬逢马虎午寅」——与《三命通会》天乙贵人表 10/10 相符；六壬排盘另有《六壬大全》官修派干合推贵（昼夜贵次序不同），两说并存不合并，此处只作命理天乙贵人对拍。');
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文天乙贵人诗直列）。');
  return { text: L.join('\n') };
}


export function tiansheText(ent, text) {
  const t = String(text || '');
  const season = ['春', '夏', '秋', '冬'].find((x) => t.includes(x)) || null;
  const r = season ? tiansheOf(season) : null;
  const L = [];
  L.push('【玉匣天赦母仓】依《玉匣記》天赦、母仓吉日，逐季照录。');
  if (r) L.push(`${r.季}：天赦 ${r.天赦}；母仓 ${r.母仓}`);
  else {
    for (const k of ['春', '夏', '秋', '冬']) L.push(`${k}：天赦 ${TIAN_SHE[k]}；母仓 ${MU_CANG[k].join('、')}`);
    L.push('土王用事后：巳、午日。');
    L.push('可带季节查询（例：天赦母仓 春）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文天赦母仓直列）。');
  return { text: L.join('\n') };
}


export function taisuiText(ent, text) {
  const t = String(text || '');
  const fang = ['东', '南', '中', '西', '北'].find((x) => t.includes(x)) || null;
  const r = fang ? taisuiOf(fang) : null;
  const L = [];
  L.push('【玉匣太岁出游】依《玉匣記》太岁神煞五方出游与还位日，逐项照录。');
  if (r) L.push(`${r.方}：出游 ${r.出游}；还位 ${r.还位}`);
  else {
    for (const f of ['东', '南', '中', '西', '北']) L.push(`${f}：出游 ${CHUYOU[f]}；还位 ${HUANWEI[f]}`);
    L.push('可带方位查询（例：太岁出游 东）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function tianenText(ent, text) {
  const nums = (String(text || '').match(/\d+/g) || []).map(Number);
  const m = nums.find((n) => n >= 1 && n <= 12) || null;
  const r = m ? tianenOf(m) : null;
  const L = [];
  L.push('【玉匣天恩月恩】依《玉匣記》天恩十五日与月恩十二月干，逐项照录。');
  if (r) L.push(`${r.月}月：月恩 ${r.月恩}`);
  else {
    L.push('天恩：' + TIAN_EN.join('、'));
    L.push('月恩：' + Object.entries(YUE_EN).map(([k, v]) => `${k}月${v}`).join('；'));
    L.push('可带月份查询（例：天恩月恩 1）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function wangxiangText(ent, text) {
  const t = String(text || '');
  const season = ['春', '夏', '秋', '冬'].find((x) => t.includes(x)) || (t.includes('四季') || t.includes('土') ? '四季' : null);
  const r = season ? wangxiangOf(season) : null;
  const L = [];
  L.push('【玉匣用日旺相】依《玉匣記》用日法，五行当令旺、受生相、克令死、受克囚、来生衰。');
  if (r) L.push(`${r.季}：旺 ${r.旺}｜相 ${r.相}｜休 ${r.休}｜囚 ${r.囚}｜死 ${r.死}`);
  else {
    for (const [k, v] of Object.entries(WANGXIANG)) L.push(`${k}：旺${v.旺}、相${v.相}、休${v.休}、囚${v.囚}、死${v.死}`);
    L.push('可带季节查询（例：用日旺相 春）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文以生克定旺相休囚死直列）。');
  return { text: L.join('\n') };
}


export function fanzhiText(ent, text) {
  const t = String(text || '');
  const zhi = Object.keys(FANZHI).find((x) => t.includes(x)) || null;
  const r = zhi ? fanzhiOf(zhi) : null;
  const L = [];
  L.push('【玉匣反支日】依《玉匣記》初一日支与反支日，逐项照录。');
  if (r) L.push(`初一 ${r.初一}日 → 反支日：初${({1:'一',2:'二',3:'三',4:'四',5:'五',6:'六'})[r.反支日]}`);
  else {
    L.push('初一子丑→初六；寅卯→初五；辰巳→初四；午未→初三；申酉→初二；戌亥→本日');
    L.push('可带日支查询（例：反支日 子）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文反支日直列）。');
  return { text: L.join('\n') };
}


export function huangwuText(ent, text) {
  const t = String(text || '');
  const season = ['春', '夏', '秋', '冬'].find((x) => t.includes(x)) || null;
  const r = season ? huangwuOf(season) : null;
  const L = [];
  L.push('【玉匣四废荒芜】依《玉匣記》四季荒芜与四废日，逐季照录。');
  if (r) L.push(`${r.季}：荒芜 ${r.荒芜.join('、')}；四废 ${r.四废}`);
  else {
    for (const k of ['春', '夏', '秋', '冬']) L.push(`${k}：荒芜 ${HUANGWU[k].join('、')}；四废 ${SI_FEI[k]}`);
    L.push('可带季节查询（例：荒芜日 春）。');
  }
  L.push('口径：正月止忌巳、二月酉、三月丑为准；只作条文索引。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function zhaiFangText(ent, text) {
  const t = String(text || '');
  const r = zhaiFangOf(t);
  const L = [];
  L.push('【宅经二十四方位】依《宅经》二十四方位名目，逐项照录。');
  if (r) L.push(`${r.方}：${r.名}`);
  else {
    L.push(Object.entries(ZHAI_FANG).map(([k, v]) => `${k}${v}`).join('；'));
    L.push('可带方位查询（例：宅经方位 乾）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文二十四方位直列）。');
  return { text: L.join('\n') };
}


export function liuyiText(ent, text) {
  const t = String(text || '');
  const gan = '甲乙丙丁戊己庚辛壬癸'.split('').find((x) => t.includes(x)) || null;
  const r = gan ? liuyiOf(gan) : null;
  const L = [];
  L.push('【玉匣六仪三奇】依《玉匣記》三奇日与六仪日，逐项照录。');
  if (r) L.push(`${r.类}：${r.干}`);
  else {
    L.push('三奇日：' + SANQI_RI.join('、'));
    L.push('六仪日：' + LIUYI.join('、'));
    L.push('可带日干查询（例：六仪三奇 乙）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function sandeText(ent, text) {
  const t = String(text || '');
  const gan = '甲乙丙丁戊己庚辛壬癸'.split('').find((x) => t.includes(x)) || null;
  const r = gan ? sandeOf(gan) : null;
  const L = [];
  L.push('【玉匣三德相合】依《玉匣記》十干五合，逐项照录。');
  if (r) L.push(`${r.干} 与 ${r.合} 合`);
  else {
    L.push(SANDE.map((p) => p.join('')).join('、'));
    L.push('可带天干查询（例：三德相合 甲）。');
  }
  L.push('参证：《命理探源·五合五行》「甲与己合化土，乙与庚化金，丙与辛合化水，丁与壬合化木，戊与癸合化火」——十干五合 5/5 与 SANDE 逐条相符。');
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列；索引条目维持 B）。');
  return { text: L.join('\n') };
}


export function luowangText(ent, text) {
  const t = String(text || '');
  const r = t ? luowangOf(t) : null;
  const L = [];
  L.push('【三命天罗地网】依《三命通会》天罗地网说，逐项照录。');
  if (r) L.push(`${r.命}：${r.罗网}`);
  else {
    L.push('火命：天罗（戌亥）；水土命：地网（辰巳）；金木命：无');
    L.push('可带命五行查询（例：天罗地网 火命）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function jiaozhaiText(ent, text) {
  const t = String(text || '');
  const fang = ['东', '南', '西', '北', '中'].find((x) => t.includes(x)) || null;
  const r = fang ? jiaozhaiOf(fang) : null;
  const L = [];
  L.push('【正一醮宅五方】依《正一醮宅仪》五方色、数、谷、龙、门，逐项照录。');
  if (r) L.push(`${r.方}：${r.色}${r.数}｜谷 ${r.谷}｜${r.龙}｜${r.门}`);
  else {
    for (const f of ['东', '南', '西', '北', '中']) {
      const v = JIAOZHAI[f];
      L.push(`${f}：${v.色}${v.数}、${v.谷}、${v.龙}、${v.门}`);
    }
    L.push('可带方位查询（例：醮宅五方 东）。');
  }
  L.push('口径：只作条文索引，不作现实用途。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function wenchangText(ent, text) {
  const t = String(text || '');
  const gan = '甲乙丙丁戊己庚辛壬癸'.split('').find((x) => t.includes(x)) || null;
  const r = gan ? wenchangOf(gan) : null;
  const L = [];
  L.push('【三命文昌贵人】依《三命通会》文昌诗诀，日干查一支。');
  if (r) L.push(`${r.干}：文昌在 ${r.文昌}`);
  else {
    for (const [k, v] of Object.entries(WENCHANG)) L.push(`${k}：${v}`);
    L.push('可带天干查询（例：文昌贵人 甲）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文诗诀直列）。');
  return { text: L.join('\n') };
}


export function taijiText(ent, text) {
  const t = String(text || '');
  const gan = '甲乙丙丁戊己庚辛壬癸'.split('').find((x) => t.includes(x)) || null;
  const r = gan ? taijiOf(gan) : null;
  const L = [];
  L.push('【三命太极贵人】依《三命通会》太极贵，日干查二支（戊己四库）。');
  if (r) L.push(`${r.干}：${r.贵人.join('、')}`);
  else {
    for (const [k, v] of Object.entries(TAIJI)) L.push(`${k}：${v.join('、')}`);
    L.push('可带天干查询（例：太极贵人 甲）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function jinyuText(ent, text) {
  const t = String(text || '');
  const gan = '甲乙丙丁戊己庚辛壬癸'.split('').find((x) => t.includes(x)) || null;
  const r = gan ? jinyuOf(gan) : null;
  const L = [];
  L.push('【三命金舆】依《三命通会》金舆，日干查支（禄前二辰）。');
  if (r) L.push(`${r.干}：金舆 ${r.金舆}`);
  else {
    for (const [k, v] of Object.entries(JINYU)) L.push(`${k}：${v}`);
    L.push('可带日干查询（例：金舆 甲）。');
  }
  L.push('参证：《乾元秘旨·金轝》「常居禄前二辰，如甲年禄在寅，辰为金轝之类」——十干金舆 10/10 与禄前二辰表相符。');
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function taohuaText(ent, text) {
  const t = String(text || '');
  const zhi = ['亥', '卯', '未', '巳', '酉', '丑', '寅', '午', '戌', '申', '子', '辰'].find((x) => t.includes(x)) || null;
  const gan = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'].find((x) => t.includes(x)) || null;
  const r = zhi ? taohuaOf(zhi) : gan ? hongyanOf(gan) : null;
  const L = [];
  L.push('【三命桃花红艳】依《三命通会》桃花煞、红艳煞，逐项照录。');
  if (r) L.push(r.桃花 ? `${r.支}：桃花 ${r.桃花}` : `${r.干}：红艳 ${r.红艳}`);
  else {
    L.push('桃花：亥卯未在子、巳酉丑在午、寅午戌在卯、申子辰在酉');
    L.push('红艳：甲午、乙午、丙寅、丁未、戊子、己辰、庚戌、辛酉、壬巳、癸申');
    L.push('可带地支或天干查询（例：桃花红艳 亥 / 桃花红艳 甲）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function guchenText(ent, text) {
  const t = String(text || '');
  const zhi = ['亥', '子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌'].find((x) => t.includes(x)) || null;
  const r = zhi ? guchenOf(zhi) : null;
  const L = [];
  L.push('【三命孤辰寡宿】依《三命通会》孤辰寡宿，年支三会组查二支。');
  if (r) L.push(`${r.支}（${r.组}）：孤辰 ${r.孤辰}；寡宿 ${r.寡宿}`);
  else {
    for (const [k, v] of Object.entries(GUCHEN)) L.push(`${k}：孤辰${v.孤辰}、寡宿${v.寡宿}`);
    L.push('可带年支查询（例：孤辰寡宿 子）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function jieshaText(ent, text) {
  const t = String(text || '');
  const zhi = ['申', '子', '辰', '寅', '午', '戌', '巳', '酉', '丑', '亥', '卯', '未'].find((x) => t.includes(x)) || null;
  const r = zhi ? jieshaOf(zhi) : null;
  const L = [];
  L.push('【三命劫煞亡神】依《三命通会》三合组劫煞、亡神。');
  if (r) L.push(`${r.支}（${r.组}）：劫煞 ${r.劫煞}；亡神 ${r.亡神}`);
  else {
    for (const [k, v] of Object.entries(JIESHA)) L.push(`${k}：劫煞${v.劫煞}、亡神${v.亡神}`);
    L.push('可带三合支查询（例：劫煞亡神 申）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function xiangciText(ent, text) {
  const t = String(text || '');
  const r = xiangciOf(t);
  const L = [];
  L.push('【神相全编相法次序】依《神相全编》相法次第，逐项照录。');
  if (r) L.push(`条目：${r}`);
  else {
    L.push(XIANG_CI.map((x, i) => `${i + 1}. ${x}`).join('\n'));
    L.push('可带条目查询（例：相法次序 先观骨格）。');
  }
  L.push('口径：只作文本索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function wuyueText(ent, text) {
  const t = String(text || '');
  const r = wuyueOf(t);
  const L = [];
  L.push('【神相五岳四渎】依《神相全编》五岳、四渎配属，逐项照录。');
  if (r) L.push(`${r.类}：${r.部} 为 ${r.名}`);
  else {
    L.push('五岳：' + Object.entries(WUYUE).map(([k, v]) => `${k}${v}`).join('、'));
    L.push('四渎：' + Object.entries(SIDU).map(([k, v]) => `${k}${v}`).join('、'));
    L.push('可带部位查询（例：五岳四渎 左颧）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function shangwuText(ent, text) {
  const t = String(text || '');
  const gan = '甲乙丙丁戊己庚辛壬癸'.split('').find((x) => t.includes(x)) || null;
  const r = gan ? shangwuOf(gan) : null;
  const L = [];
  L.push('【玉匣上兀下兀】依《玉匣記》上兀、下兀法诀，逐项照录。');
  if (r) L.push(`${r.干}（${r.类}）：正月起 ${r.正月起}｜上兀 ${SHANGWU.上兀}｜下兀 ${SHANGWU.下兀}`);
  else {
    L.push('阳干甲丙戊庚壬：正月起乾；阴干乙丁己辛癸：正月起巽');
    L.push('巽为上兀日，坤为下兀日。');
    L.push('可带年干查询（例：上兀下兀 甲）。');
  }
  L.push('口径：原书图表残缺，不强推日序；只作条文索引。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function shenxiangWuguanText(ent, text) {
  const t = String(text || '');
  const r = sgWuguanOf(t);
  const L = [];
  L.push('【神相五官】依《神相全编》五官配属，逐项照录。');
  if (r) L.push(`${r.官}：${r.名}`);
  else {
    L.push(Object.entries(SG_WUGUAN).map(([k, v]) => `${k}为${v}`).join('、'));
    L.push('可带部位查询（例：五官 眉）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function liueText(ent, text) {
  const t = String(text || '');
  const zhi = ['申', '子', '辰', '寅', '午', '戌', '亥', '卯', '未', '巳', '酉', '丑'].find((x) => t.includes(x)) || null;
  const r = zhi ? liueOf(zhi) : null;
  const L = [];
  L.push('【三命六厄】依《三命通会》六厄，三合局查厄支。');
  if (r) L.push(`${r.支}（${r.组}）：六厄 ${r.六厄}`);
  else {
    for (const [k, v] of Object.entries(LIUE)) L.push(`${k}：六厄 ${v}`);
    L.push('可带三合支查询（例：六厄 申）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function santingText(ent, text) {
  const t = String(text || '');
  const r = santingOf(t);
  const L = [];
  L.push('【神相三停】依《神相全编》面部三停：额门、准头、地角。');
  if (r) L.push(`${r.停}：${r.部}`);
  else {
    L.push(Object.entries(SANTING).map(([k, v]) => `${k}${v}`).join('、'));
    L.push('可带三停查询（例：三停 上停）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function datouxiuText(ent, text) {
  const t = String(text || '');
  const gz = DAY8.concat(DAY6).find((x) => t.includes(x)) || null;
  const r = gz ? datouxiuOf(gz) : null;
  const L = [];
  L.push('【玉匣大偷修日】依《玉匣記》大偷修八日与郑氏六日，逐项照录。');
  if (r) L.push(`${r.日柱}：大偷修八日 ${r.八日 ? '是' : '否'}；郑氏六日 ${r.六日 ? '是' : '否'}`);
  else {
    L.push('大偷修八日：' + DAY8.join('、'));
    L.push('郑氏六日：' + DAY6.join('、'));
    L.push('可带日柱查询（例：大偷修 壬子）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function yuekongText(ent, text) {
  const t = String(text || '');
  const zhi = ['寅', '午', '戌', '亥', '卯', '未', '申', '子', '辰', '巳', '酉', '丑'].find((x) => t.includes(x)) || null;
  const r = zhi ? yuekongOf(zhi) : null;
  const L = [];
  L.push('【三命月空】依《三命通会》月空，三合月组查月空干。');
  if (r) L.push(`${r.支}（${r.组}）：月空 ${r.月空}`);
  else {
    for (const [k, v] of Object.entries(YUEKONG)) L.push(`${k}：月空 ${v}`);
    L.push('可带月支查询（例：月空 寅）。');
  }
  L.push('参证：《星学大成·论月空》「寅午戌月在壬，申子辰月在丙，亥卯未月在庚，巳酉丑月在甲」——4/4 与三命通会月空表相符。');
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function goujiaoText(ent, text) {
  const t = String(text || '');
  const m = t.match(/([甲乙丙丁戊己庚辛壬癸])([子丑寅卯辰巳午未申酉戌亥])/);
  const sex = /男/.test(t) ? '男' : /女/.test(t) ? '女' : null;
  const r = m && sex ? goujiaoOf(m[1], m[2], sex) : null;
  const L = [];
  L.push('【三命勾绞】依《三命通会》勾绞，年柱阴阳与性别定勾、绞支。');
  if (r) L.push(`${r.年柱}（${r.年阴阳}／${r.性别}）：勾 ${r.勾}；绞 ${r.绞}`);
  else {
    L.push('阳男阴女：命前三辰为勾、命后三辰为绞；阴男阳女：命前三辰为绞、命后三辰为勾。');
    L.push('可带年柱与性别查询（例：勾绞 甲子 男）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function yimaText(ent, text) {
  const t = String(text || '');
  const zhi = ['申', '子', '辰', '寅', '午', '戌', '巳', '酉', '丑', '亥', '卯', '未'].find((x) => t.includes(x)) || null;
  const r = zhi ? yimaOf(zhi) : null;
  const L = [];
  L.push('【三命驿马】依《三命通会》驿马，三合组查驿马支。');
  if (r) L.push(`${r.支}（${r.组}）：驿马 ${r.驿马}`);
  else {
    for (const [k, v] of Object.entries(YIMA)) L.push(`${k}：驿马 ${v}`);
    L.push('可带三合支查询（例：驿马 申）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function lushenText(ent, text) {
  const t = String(text || '');
  const gan = '甲乙丙丁戊己庚辛壬癸'.split('').find((x) => t.includes(x)) || null;
  const r = gan ? lushenOf(gan) : null;
  const L = [];
  L.push('【三命禄神】依《三命通会》禄神，十干查禄支。');
  if (r) L.push(`${r.干}：禄在 ${r.禄}`);
  else {
    for (const [k, v] of Object.entries(LUSHEN)) L.push(`${k}：${v}`);
    L.push('可带天干查询（例：禄神 甲）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function maofaText(ent, text) {
  const t = String(text || '');
  const r = maofaOf(t);
  const L = [];
  L.push('【铁关刀毛发所属】依《神相铁关刀》毛发所属与五液所属，逐项照录。');
  if (r) L.push(`${r.类}：${r.部}属${r.属}`);
  else {
    L.push('毛发：' + Object.entries(MAOFA).map(([k, v]) => `${k}属${v}`).join('、'));
    L.push('五液：' + Object.entries(JINYE).map(([k, v]) => `${k}属${v}`).join('、'));
    L.push('可带部位查询（例：毛发所属 发）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function nvxiangText(ent, text) {
  const t = String(text || '');
  const r = nvxiangOf(t);
  const L = [];
  L.push('【公笃女相十二则】依《公笃相法》女有贱中贵者十二则，逐项照录。');
  if (r) L.push(r);
  else {
    L.push(NVXIANG.map((x, i) => `${i + 1}. ${x}`).join('\n'));
    L.push('可带条文片段查询（例：女相十二则 山林破痕）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function nvguijianText(ent, text) {
  const t = String(text || '');
  const r = nvguijianOf(t);
  const L = [];
  L.push('【公笃女相贵中贱十则】依《公笃相法》女有贵中贱者十则，逐项照录。');
  if (r) L.push(r);
  else {
    L.push(NVGUIJIAN.map((x, i) => `${i + 1}. ${x}`).join('\n'));
    L.push('可带条文片段查询（例：贵中贱 皮肤粗燥）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function nvshiText(ent, text) {
  const t = String(text || '');
  const r = nvshiOf(t);
  const L = [];
  L.push('【公笃女相十贵十夭十贱】依《公笃相法》三组十则，逐项照录。');
  if (r) L.push(`${r.类}：` + r.条.join('、'));
  else {
    L.push('十贵：' + NV_GUI.join('、'));
    L.push('十夭：' + NV_YAO.join('、'));
    L.push('十贱：' + NV_JIAN.join('、'));
    L.push('可带组别查询（例：女相十贵十夭十贱 十贵）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function pinjiText(ent, text) {
  const t = String(text || '');
  const r = pinjiOf(t);
  const L = [];
  L.push('【公笃相法十品】依《公笃相法》相法品级说，逐项照录。');
  if (r) L.push(r);
  else {
    L.push(PINJI.join('；'));
    L.push('可带品级片段查询（例：相法十品 仙佛）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function hezhiText(ent, text) {
  const t = String(text || '');
  const r = hezhiOf(t);
  const L = [];
  L.push('【铁关刀何知章】依《神相铁关刀》何知章条目，逐项照录。');
  if (r) L.push(r);
  else {
    L.push(HEZHI.map((x, i) => `${i + 1}. ${x}`).join('\n'));
    L.push('可带条目片段查询（例：何知章 水中丧）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function nvxingkuText(ent, text) {
  const t = String(text || '');
  const r = nvxingkuOf(t);
  const L = [];
  L.push('【公笃女相三十六刑二十四苦】依《公笃相法》三十六刑、二十四苦，逐项照录。');
  if (r) L.push(`${r.类}：` + r.条.join('、'));
  else {
    L.push('三十六刑：' + NVXING.join('、'));
    L.push('二十四苦：' + NVKU.join('、'));
    L.push('可带组别查询（例：女相刑苦 三十六刑）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function liuzhuangWuxingText(ent, text) {
  const t = String(text || '');
  const r = liuzhuangWuxingOf(t);
  const L = [];
  L.push('【柳庄五行所属】依《柳庄相法》面部五行所属，逐项照录。');
  if (r) L.push(`${r.部}属${r.行}`);
  else {
    L.push(Object.entries(LIUZHUANG_WUXING).map(([k, v]) => `${k}${v}星`).join('、'));
    L.push('可带部位查询（例：柳庄五行 左耳）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function lzWuguanLiufuText(ent, text) {
  const t = String(text || '');
  const r = lzWuguanLiufuOf(t);
  const L = [];
  L.push('【柳庄五官六府】依《柳庄相法》五官、六府配属，逐项照录。');
  if (r) L.push(`${r.类}：${r.部}为${r.名}`);
  else {
    L.push('五官：' + Object.entries(WUGUAN_LZ).map(([k, v]) => `${k}${v}`).join('、'));
    L.push('六府：' + Object.entries(LIUFU_LZ).map(([k, v]) => `${k}${v}`).join('、'));
    L.push('可带部位查询（例：柳庄五官六府 眉）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function liuzhuangXiangkeText(ent, text) {
  const t = String(text || '');
  const r = xiangkeOf(t);
  const L = [];
  L.push('【柳庄五行相克】依《柳庄相法》五行相克，逐项照录。');
  if (r) L.push(`${r.相}：${r.克}，${r.断}`);
  else {
    L.push(XIANGKE.map((x) => `${x.相}${x.克}，${x.断}`).join('；'));
    L.push('可带形相或五行查询（例：柳庄相克 火克金）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function yangrenText(ent, text) {
  const t = String(text || '');
  const gan = '甲乙丙丁戊己庚辛壬癸'.split('').find((x) => t.includes(x)) || null;
  const r = gan ? yangrenOf(gan) : null;
  const L = [];
  L.push('【三命羊刃飞刃】依《三命通会》羊刃、飞刃，十干查二支。');
  if (r) L.push(`${r.干}：羊刃 ${r.羊刃}；飞刃 ${r.飞刃}`);
  else {
    for (const [k, v] of Object.entries(YANGREN)) {
      const f = yangrenOf(k).飞刃;
      L.push(`${k}：羊刃${v}、飞刃${f}`);
    }
    L.push('可带天干查询（例：羊刃 甲）。');
  }
  L.push('参证：《乾元秘旨·刃星》「刃居禄前一位……卯午酉子为甲丙戊庚壬之禄前一位……乙禄卯，寅为禄之前位；丁己禄午，巳为禄之前位；辛禄酉，申为禄之前位；癸禄子，亥为禄之前位」——阳干 5/5 与三命通会表同；阴干五刃作乙寅、丁巳、己巳、辛申、癸亥，与三命通会乙辰、丁未、己未、辛戌、癸丑异说 5/10（底本斥传袭之谬），两说并存，本法仍依三命通会。');
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function shuzhuText(ent, text) {
  const t = String(text || '');
  const gz = SHUZHU.concat(['甲寅','甲申','甲巳','甲亥','乙寅','乙申','乙巳','乙亥','丙寅','丙申','丙巳','丙亥','丁寅','丁申','丁巳','丁亥','戊寅','戊申','戊巳','戊亥','己寅','己申','己巳','己亥','庚寅','庚申','庚巳','庚亥','辛寅','辛申','辛巳','辛亥','壬寅','壬申','壬巳','壬亥','癸寅','癸申','癸巳','癸亥']).find((x) => t.includes(x)) || null;
  const r = gz ? shuzhuOf(gz) : null;
  const L = [];
  L.push('【玉匣竖柱吉日】依《玉匣記》竖柱吉日与四柱日，逐项照录。');
  if (r) L.push(`${r.日柱}：竖柱吉日 ${r.吉日 ? '是' : '否'}；四柱日 ${r.四柱日 ? '是' : '否'}`);
  else {
    L.push('竖柱吉日：' + SHUZHU.join('、'));
    L.push('四柱日支：' + SIZHU.join('、'));
    L.push('可带日柱查询（例：竖柱吉日 丙寅）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function zaozaoText(ent, text) {
  const t = String(text || '');
  const nums = (t.match(/\d+/g) || []).map(Number);
  const m = nums.find((n) => n >= 1 && n <= 12) || null;
  const zhi = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'].find((x) => t.includes(x)) || null;
  const r = m && zhi ? zaozaoOf(m, zhi) : null;
  const L = [];
  L.push('【玉匣作灶吉日】依《玉匣記》作灶吉日与逐月日支，逐项照录。');
  if (r) L.push(`${r.月}月：宜 ${r.宜支.join('、')}；日支 ${r.日支} → ${r.合 ? '合' : '不合'}`);
  else {
    L.push('作灶日柱：' + ZAOZAO.join('、'));
    for (const [k, v] of Object.entries(MONTH_ZHI)) L.push(`${k}月：${v.join('、')}日`);
    L.push('可带月份与日支查询（例：作灶吉日 1 戌）。');
  }
  L.push('口径：原文另言宜向西南吉、东北凶；只作条文索引。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function pingjiText(ent, text) {
  const t = String(text || '');
  const gz = (t.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/) || [null])[0];
  const r = gz ? pingjiOf(gz) : null;
  const L = [];
  L.push('【玉匣平基吉日】依《玉匣記》平基吉日二十日，逐项照录。');
  if (r) L.push(`${r.日柱}：${r.吉日 ? '平基吉日' : '不在平基吉日表'}`);
  else {
    L.push('平基吉日：' + PINGJI.join('、'));
    L.push('可带日柱查询（例：平基吉日 甲子）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function shangliangText(ent, text) {
  const t = String(text || '');
  const gz = (t.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/) || [null])[0];
  const r = gz ? shangliangOf(gz) : null;
  const L = [];
  L.push('【玉匣上梁吉日】依《玉匣記》上梁吉日三十六日，逐项照录。');
  if (r) L.push(`${r.日柱}：${r.吉日 ? '上梁吉日' : '不在上梁吉日表'}`);
  else {
    L.push('上梁吉日：' + SHANGLIANG.join('、'));
    L.push('可带日柱查询（例：上梁吉日 甲子）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function qigongText(ent, text) {
  const t = String(text || '');
  const gz = (t.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/) || [null])[0];
  const r = gz ? qigongOf(gz) : null;
  const L = [];
  L.push('【玉匣起工架马吉日】依《玉匣記》起工架马吉日二十三日，逐项照录。');
  if (r) L.push(`${r.日柱}：${r.吉日 ? '起工架马吉日' : '不在起工架马吉日表'}`);
  else {
    L.push('起工架马吉日：' + QIGONG.join('、'));
    L.push('可带日柱查询（例：起工架马 己巳）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function chufangText(ent, text) {
  const t = String(text || '');
  const gz = (t.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/) || [null])[0];
  const r = gz ? chufangOf(gz) : null;
  const L = [];
  L.push('【玉匣修作厨房吉日】依《玉匣記》修作厨房吉日十二日，逐项照录。');
  if (r) L.push(`${r.日柱}：${r.吉日 ? '修作厨房吉日' : '不在修作厨房吉日表'}`);
  else {
    L.push('修作厨房吉日：' + CHUFANG.join('、'));
    L.push('可带日柱查询（例：修作厨房 丙寅）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function cangkuText(ent, text) {
  const t = String(text || '');
  const season = ['春', '夏', '秋', '冬'].find((x) => t.includes(x)) || null;
  const r = season ? cangkuOf(season) : null;
  const L = [];
  L.push('【玉匣造仓库吉日】依《玉匣記》四季造仓库吉日与修仓库吉日，逐项照录。');
  if (r) L.push(`${r.季}：造仓 ${r.造仓.join('、')}`);
  else {
    for (const k of ['春', '夏', '秋', '冬']) L.push(`${k}：${CANGKU[k].join('、')}`);
    L.push('修仓库：' + XIUCANG.join('、'));
    L.push('可带季节查询（例：造仓库 春）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function anchuangText(ent, text) {
  const t = String(text || '');
  const gz = (t.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/) || [null])[0];
  const r = gz ? anchuangOf(gz) : null;
  const L = [];
  L.push('【玉匣安床吉日】依《玉匣記》安床吉日三十四日，逐项照录。');
  if (r) L.push(`${r.日柱}：${r.吉日 ? '安床吉日' : '不在安床吉日表'}`);
  else {
    L.push('安床吉日：' + ANCHUANG.join('、'));
    L.push('可带日柱查询（例：安床吉日 甲子）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function zaochuangText(ent, text) {
  const t = String(text || '');
  const xiu = ['心', '昂', '奎', '娄', '箕', '尾', '参', '危'].find((x) => t.includes(x)) || null;
  const r = xiu ? zaochuangOf(xiu) : null;
  const L = [];
  L.push('【玉匣造床忌宿】依《玉匣記》造床忌宿歌，逐项照录。');
  if (r) L.push(`${r.宿}宿：${r.忌 || r.宿 === '危' ? '忌' : '不在首列七宿'}`);
  else {
    L.push('忌宿：' + ZAOCHUANG_JISU.join('、'));
    L.push('歌诀：心昂奎娄箕尾参，危宿逢之总不安；造床若犯此星宿，十个孩儿九个亡。');
    L.push('可带星宿查询（例：造床忌宿 心）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function hezhangText(ent, text) {
  const t = String(text || '');
  const gz = (t.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/) || [null])[0];
  const r = gz ? hezhangOf(gz) : null;
  const L = [];
  L.push('【玉匣合帐裁衣吉日】依《玉匣記》合帐裁衣吉日，逐项照录。');
  if (r) L.push(`${r.日柱}：${r.吉日 ? '合帐裁衣吉日' : '不在合帐裁衣吉日表'}`);
  else {
    L.push('合帐裁衣吉日：' + HEZHANG.join('、'));
    L.push('可带日柱查询（例：合帐裁衣 甲子）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function anjingText(ent, text) {
  const t = String(text || '');
  const gz = (t.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/) || [null])[0];
  const r = gz ? anjingOf(gz) : null;
  const L = [];
  L.push('【玉匣安机经络吉日】依《玉匣記》安机经络吉日，逐项照录。');
  if (r) L.push(`${r.日柱}：${r.吉日 ? '安机经络吉日' : '不在安机经络吉日表'}`);
  else {
    L.push('安机经络吉日：' + ANJING.join('、'));
    L.push('可带日柱查询（例：安机经络 甲子）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function zaojiuText(ent, text) {
  const t = String(text || '');
  const gz = (t.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/) || [null])[0];
  const r = gz ? zaojiuOf(gz) : null;
  const L = [];
  L.push('【玉匣造曲造酒吉日】依《玉匣記》造曲吉日与造酒吉日，逐项照录。');
  if (r) L.push(`${r.日柱}：造曲 ${r.造曲 ? '是' : '否'}；造酒 ${r.造酒 ? '是' : '否'}`);
  else {
    L.push('造曲吉日：' + ZAOQU.join('、') + '；又三伏日');
    L.push('造酒吉日：' + ZAOJIU_DAY.join('、'));
    L.push('可带日柱查询（例：造曲造酒 辛未）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function hejiangText(ent, text) {
  const t = String(text || '');
  const gz = (t.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/) || [null])[0];
  const r = gz ? hejiangOf(gz) : null;
  const L = [];
  L.push('【玉匣合酱吉日】依《玉匣記》合酱吉日五日，逐项照录。');
  if (r) L.push(`${r.日柱}：${r.吉日 ? '合酱吉日' : '不在合酱吉日表'}`);
  else {
    L.push('合酱吉日：' + HEJIANG.join('、'));
    L.push('可带日柱查询（例：合酱吉日 丙寅）。');
  }
  L.push('口径：忌水痕日；只作条文索引。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function maizhuText(ent, text) {
  const t = String(text || '');
  const gz = (t.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/) || [null])[0];
  const r = gz ? maizhuOf(gz) : null;
  const L = [];
  L.push('【玉匣买猪吉日】依《玉匣記》买猪吉日与出猪凶日，逐项照录。');
  if (r) L.push(`${r.日柱}：买猪吉日 ${r.吉日 ? '是' : '否'}；出猪凶日 ${r.出猪凶 ? '是' : '否'}`);
  else {
    L.push('买猪吉日：' + MAIZHU.join('、'));
    L.push('出猪凶日：亥日不出猪。');
    L.push('可带日柱查询（例：买猪吉日 甲子）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function zhujuanText(ent, text) {
  const t = String(text || '');
  const gz = (t.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/) || [null])[0];
  const r = gz ? zhujuanOf(gz) : null;
  const L = [];
  L.push('【玉匣作猪圈吉日】依《玉匣記》作猪圈吉日与修猪圈吉日，逐项照录。');
  if (r) L.push(`${r.日柱}：作猪圈吉日 ${r.吉日 ? '是' : '否'}；修圈宜申子辰 ${r.修圈 ? '是' : '否'}`);
  else {
    L.push('作猪圈吉日：' + ZHUJUAN.join('、'));
    L.push('修猪圈吉日：宜申、子、辰日。');
    L.push('可带日柱查询（例：作猪圈 甲子）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function jiqiText(ent, text) {
  const t = String(text || '');
  const gz = (t.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/) || [null])[0];
  const r = gz ? jiqiOf(gz) : null;
  const L = [];
  L.push('【玉匣作鸡鹅鸭栖吉日】依《玉匣記》作鸡鹅鸭栖吉日二十日，逐项照录。');
  if (r) L.push(`${r.日柱}：${r.吉日 ? '作鸡鹅鸭栖吉日' : '不在作鸡鹅鸭栖吉日表'}`);
  else {
    L.push('作鸡鹅鸭栖吉日：' + JIQI.join('、'));
    L.push('可带日柱查询（例：作鸡鹅鸭栖 乙丑）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function ganzhiWuxingText(ent, text) {
  const t = String(text || '');
  const ch = '甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥'.split('').find((x) => t.includes(x)) || null;
  const r = ch ? ganzhiWuxingOf(ch) : null;
  const L = [];
  L.push('【玉匣干支五行】依《玉匣記》天干五行与地支五行，逐项照录。');
  if (r) L.push(`${r.类} ${r.字}：${r.行}`);
  else {
    L.push('天干：' + Object.entries(GAN_WUXING).map(([k, v]) => `${k}${v}`).join('、'));
    L.push('地支：' + Object.entries(ZHI_WUXING).map(([k, v]) => `${k}${v}`).join('、'));
    L.push('可带干支字查询（例：干支五行 甲）。');
  }
  L.push('口径：只作条文索引。');
  L.push('参证：《东厨司命灯仪》五方五帝灶君（东方甲乙青、南方丙丁赤、西方庚辛白、北方壬癸黑、中宫戊己黄）天干五方 5/5 与《玉匣記》同，五色 5/5。');
  L.push('参证（续）：《太上洞玄灵宝五岳真符》东方甲乙寅卯青木岁星、南方丙丁巳午赤火荧惑、中央戊己丑辰未戌黄土镇星、西方庚辛申酉白金太白、北方壬癸亥子黑水辰星——天干五方 5/5、地支五方 5/5、五色 5/5、五星 5/5、五季 5/5；《太上灵宝五符序·灵宝五帝官将号》苍帝甲乙青木岁星、赤帝丙丁赤火荧惑、黄帝戊己黄土镇星、白帝庚辛白金太白、黑帝壬癸玄水辰——天干五方 5/5、五色 5/5、五行 5/5、五星 5/5、五季 5/5；《太上无极大道自然真一五称符上经·卷上》五方五帝日甲乙/丙丁/庚辛/壬癸/戊己——天干五方 5/5、五行 5/5、五色 5/5、五季 5/5；《太上北斗二十八章经》贪狼东甲乙木青、巨门中戊己土黄、禄存/文曲北壬癸水黑、廉贞南丙丁火绯、武曲/破军西庚辛金白——天干五方 5/5、五行 5/5、五色 5/5（南方作绯红朱，赤色系）；五瘟鬼众五方天干五行 5/5。');
  L.push('参证（续二）：《周易阐真·河图》一六北壬癸水、二七南丙丁火、三八东甲乙木、四九西庚辛金、五十中戊己土——天干五方 5/5、五行 5/5；《太上三洞传授道德经紫虚箓拜表仪》东方甲乙岁星、南方丙丁荧惑、中央戊己镇星、西方庚辛太白、北方壬癸辰星——天干五方 5/5；《太上洞玄灵宝投简符文要诀》东方甲乙青木岁星、南方丙丁赤火、中央戊己黄土、西方庚辛白金、北方壬癸玄水——天干五方 5/5、五行 5/5、五色 5/5、五星 5/5；《钟吕传道集·论五行第六》甲乙东方木、丙丁南方火、戊己中央土、庚辛西方金、壬癸北方水——天干五方 5/5、五行 5/5。');
  L.push('参证（续三）：《元辰章醮立成历·卷上》东方九夷甲乙君/寅卯青帝、南方八蛮丙丁君/巳午赤帝、西方六戎庚辛君/申酉白帝、北方五狄壬癸君/亥子黑帝、中央三秦戊己君/辰戌丑未黄帝——天干五方 5/5、地支五方 5/5、五行/五色 5/5；《上清佩符文诀·上清佩符文白券诀》太上甲乙入木、丙丁入火、庚辛入金、壬癸入水、戊己入土——天干五行 5/5；《太上三五正一盟威阅箓醮仪》《太上正一阅箓仪》东方青始甲乙君、南方赤始丙丁君、西方白始庚辛君、北方黑始壬癸君、中央黄始戊己君——天干五方 5/5、五色 5/5；《受箓次第法信仪》寅卯生人青帝东岳、巳午赤帝南岳、申酉白帝西岳、亥子黑帝北岳、辰戌丑未黄帝中岳——地支五方 5/5、五帝/五岳 5/5；《灵宝无量度人上品妙经符图（宋佚名）·卷中》春甲乙/夏丙丁/秋庚辛/冬壬癸/四季戊己——天干五方 5/5、五色 5/5。');
  L.push('参证（续四）：《太上灵宝朝天谢罪大忏·卷之一》东岳泰山青帝真君、南岳衡山赤帝真君、西岳华山白帝真君、北岳常山黑帝真君、中岳嵩山黄帝真君——五岳/五帝/五色 5/5（底本北岳作常山即恒山讳改照录）；《紫皇炼度玄科》青帝护魂卯肝木、赤帝养炁午心火、白帝侍魄酉肺金、黑帝通血子肾水、黄帝中主中脾土——五帝/五行/五色 5/5、地支四正+中 5/5（五星列照非标准五星名，不并入看星命）。');
  L.push('参证（续五）：《周易传义大全·系辞传》「甲乙木丙丁火戊巳土庚辛金壬癸水」——天干五行 5/5（底本「十于」即十干、「戊巳」即戊己，照录）；《太上灵宝玉匮明真大斋言功仪》东方青帝九气君、南方赤帝三气君、西方白帝七气君、北方黑帝五气君、中央黄帝一气君——五方/五帝/五色 5/5；《正一解卮醮仪》东方青帝九炁君、南方赤帝三炁君、西方白帝七炁君、北方黑帝五炁君、中央黄帝一炁君——五方/五帝/五色 5/5（炁数 9/3/7/5/1 与正一醮宅仪五方色数不同，不并入查醮宅五方）；《正一出官章仪》东方青帝、南方赤帝、西方白帝、北帝黑帝、中央黄帝——五方/五帝/五色 5/5（底本「北帝黑帝」当作「北方黑帝」照录）；《无上九霄玉清大梵紫微玄都雷霆玉经》中央黄帝、东方青帝、南方赤帝、西方白帝、北方黑帝——五方/五帝/五色 5/5；《太上老君混元三部符·卷上》东方青帝符主春三月、南方赤帝符主夏三月、西方白帝符主秋三月、北方黑帝符主冬三月、中央黄帝符主收四季——五方/五帝/五色/五季 5/5（五方起土配星异说仍不并入看星命）；《太上洞玄灵宝五帝醮祭招真玉诀》东方苍帝君、南方赤帝君、中央黄帝君、西方白帝君、北方黑帝君——五方/五帝/五色 5/5（东方作苍帝君）。');
  L.push('参证（续六）：《三洞神符记·太上敷落五篇》东方苍精飞云玉篇……青帝护魂无形影、南方赤字玄精凝章玉篇……赤帝养气通营卫、西方流精神英玉篇……白帝侍魄营固守、北方紫册玄冥玉篇……黑帝通血流脉津、中央飞英总云玉篇……黄帝中主招回黄——五方/五帝/五色 5/5；《太上洞渊三昧神咒斋忏谢仪·忏方》东方……青帝九气玉门神仙、南方……玄和天赤帝、西方……白帝高仙、北方……黑帝皇老，忏方次颂「中央戊己神，黄帝统四维」——五方/五帝/五色 5/5（中央黄帝见次颂；底本下方另有「黄老黄帝」照录）。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function chuanjingText(ent, text) {
  const t = String(text || '');
  const gz = (t.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/) || [null])[0];
  const r = gz ? chuanjingOf(gz) : null;
  const L = [];
  L.push('【玉匣穿井修井吉日】依《玉匣記》穿井吉日与修井吉日，逐项照录。');
  if (r) L.push(`${r.日柱}：穿井吉日 ${r.穿井 ? '是' : '否'}；修井吉日 ${r.修井 ? '是' : '否'}`);
  else {
    L.push('穿井吉日：' + CHUANJING.join('、'));
    L.push('修井吉日：' + XIUJING.join('、'));
    L.push('可带日柱查询（例：穿井修井 甲子）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function kaigouText(ent, text) {
  const t = String(text || '');
  const gz = (t.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/) || [null])[0];
  const r = gz ? kaigouOf(gz) : null;
  const L = [];
  L.push('【玉匣开沟吉日】依《玉匣記》开沟吉日七日，逐项照录。');
  if (r) L.push(`${r.日柱}：${r.吉日 ? '开沟吉日' : '不在开沟吉日表'}`);
  else {
    L.push('开沟吉日：' + KAIGOU.join('、'));
    L.push('可带日柱查询（例：开沟吉日 甲子）。');
  }
  L.push('口径：原文另言宜开、平日；只作条文索引。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function xietuText(ent, text) {
  const t = String(text || '');
  const gz = (t.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/) || [null])[0];
  const r = gz ? xietuOf(gz) : null;
  const L = [];
  L.push('【玉匣谢土吉日】依《玉匣記》谢土吉日八日，逐项照录。');
  if (r) L.push(`${r.日柱}：${r.吉日 ? '谢土吉日' : '不在谢土吉日表'}`);
  else {
    L.push('谢土吉日：' + XIETU.join('、'));
    L.push('可带日柱查询（例：谢土吉日 庚午）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function zuoceText(ent, text) {
  const t = String(text || '');
  const gz = (t.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/) || [null])[0];
  const r = gz ? zuoceOf(gz) : null;
  const L = [];
  L.push('【玉匣作厕吉日】依《玉匣記》作厕吉日三组，逐项照录。');
  if (r) L.push(`${r.日柱}：作厕吉日 ${r.吉日 ? '是' : '否'}；天聋日 ${r.天聋 ? '是' : '否'}；地哑日 ${r.地哑 ? '是' : '否'}`);
  else {
    L.push('常日：甲子、丙寅、戊辰、丙申');
    L.push('天聋日：' + TIANLONG.join('、'));
    L.push('地哑日：' + DIYA.join('、'));
    L.push('可带日柱查询（例：作厕吉日 甲子）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function famuText(ent, text) {
  const t = String(text || '');
  const gz = (t.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/) || [null])[0];
  const r = gz ? famuOf(gz) : null;
  const L = [];
  L.push('【玉匣入山伐木吉日】依《玉匣記》入山伐木吉日，逐项照录。');
  if (r) L.push(`${r.日柱}：${r.吉日 ? '入山伐木吉日' : '不在入山伐木吉日表'}`);
  else {
    L.push('入山伐木吉日：' + FAMU.join('、'));
    L.push('可带日柱查询（例：入山伐木 己巳）。');
  }
  L.push('口径：原文另言伐松伐竹宜忌；只作条文索引。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function jinguText(ent, text) {
  const t = String(text || '');
  const gz = (t.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/) || [null])[0];
  const r = gz ? jinguOf(gz) : null;
  const L = [];
  L.push('【玉匣浸谷吉日】依《玉匣記》浸谷吉日六日，逐项照录。');
  if (r) L.push(`${r.日柱}：${r.吉日 ? '浸谷吉日' : '不在浸谷吉日表'}`);
  else {
    L.push('浸谷吉日：' + JINGU.join('、'));
    L.push('可带日柱查询（例：浸谷吉日 甲戌）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function xiayangText(ent, text) {
  const t = String(text || '');
  const gz = (t.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/) || [null])[0];
  const r = gz ? xiayangOf(gz) : null;
  const L = [];
  L.push('【玉匣下秧吉日】依《玉匣記》下秧吉日，逐项照录。');
  if (r) L.push(`${r.日柱}：${r.吉日 ? '下秧吉日' : '不在下秧吉日表'}`);
  else {
    L.push('下秧吉日：' + XIAYANG.join('、'));
    L.push('可带日柱查询（例：下秧吉日 辛未）。');
  }
  L.push('口径：只作条文索引，不作现实吉凶建议。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function zaiheText(ent, text) {
  const t = String(text || '');
  const gz = (t.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/) || [null])[0];
  const r = gz ? zaiheOf(gz) : null;
  const L = [];
  L.push('【玉匣栽禾吉日】依《玉匣記》栽禾吉日，逐项照录。');
  if (r) L.push(`${r.日柱}：${r.吉日 ? '栽禾吉日' : '不在栽禾吉日表'}`);
  else {
    L.push('栽禾吉日：' + ZAIHE.join('、'));
    L.push('可带日柱查询（例：栽禾吉日 庚午）。');
  }
  L.push('口径：宜开、收日；只作条文索引。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}


export function geheText(ent, text) {
  const t = String(text || '');
  const gz = (t.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/) || [null])[0];
  const r = gz ? geheOf(gz) : null;
  const L = [];
  L.push('【玉匣割禾吉日】依《玉匣記》割禾吉日，逐项照录。');
  if (r) L.push(`${r.日柱}：${r.吉日 ? '割禾吉日' : '不在割禾吉日表'}`);
  else {
    L.push('割禾吉日：' + GEHE.join('、'));
    L.push('可带日柱查询（例：割禾吉日 庚午）。');
  }
  L.push('口径：宜收、成、开日；只作条文索引。');
  L.push('证据档：B（原文直列）。');
  return { text: L.join('\n') };
}
