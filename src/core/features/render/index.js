/**
 * src/core/features/render/index.js —— 174 项功能的文本出料注册表
 * 本文件只做文本装配，不含算法规则表（规则的文献出处见对应内核模块文件头）。
 *
 * 大白话：内核只负责「算出结构化的盘」，这一层负责把盘写成中文多行文本，
 * 页面再用 result-format 把文本切成「首段导读 + 标签行 + 段落」。
 * 键 = 处理器名（与 registry.FEATURES[].handler 一一对应）。
 *
 * 约定：每个出料函数返回 {text} 或 {prompt}（缺料问句）；
 * 入参统一为同一个「生辰包」：{date:{year,month,day}, time:{hour,minute}|null, gender, name}
 * —— 由 birthPack() 把 analyzer 的 {y,m,d,h,minute,gender,name} 转过来。
 */

import { fourPillarsText, luckCyclesText, chartPatternsText, symbolicStarsText } from './four-pillars.js';
import { purpleStarText, transformationsText } from './purple-star.js';
import { mysticGatesHourText, mysticGatesDayText, mysticGatesQuarterText, mysticGatesMirrorText, mysticGatesYearMonthText, mysticGatesFlyingText, mysticGatesPatternsText, sixRenText, sixRenBifaText } from './mystic-gates.js';
import { sixLinesText, sixLinesStrengthText, plumBlossomText } from './six-lines.js';
import { flyingStarsText, eightMansionsText, almanacText, lunisolarConvertText } from './geomancy.js';
import { taixuanText, astrologyCnText, fengshuiText, jianchuText, jinkoujueText, dreamsText, lingqiText, xiangsText, namingText, miscText, divinationSlipsText } from './independent.js';
import { kangxiText, wugeText } from './kangxi.js';
import { guanyinText } from './guanyin.js';
import { taiyiBamenText, kanyuText, qizhengText, wuxingDayiText, jingfangText, huozhulinText, bingjianText, yanqinText, shanxiangText, suixingText, yuxiajiText, jinFuJingText, cuiguanText, renlunText, tianyuText, guibuText, qingnangText, xufuText, liurenJiangText, taiyiJingText, yuguanText, shenxiangText, qimenYuanText, liurenYuejiangText, liurenChangshengText, zhaijingText, renshenText, nayinText, zhaifaText, zhaifaFangweiText, sanyuanLongText, zhaifaXingText, yuxiajiRijiText, tiandeText, daozhangText, sijingText, rudiyanText, xingxinText, wulongText, yuzhaoText, zangshuText, shiguanText, liuzhuangText, tianyuanText, tieguandaoText, gongduText, shengqiText, yangzhaiText, zhoubiText, rigaoText, zhaifaWuyaoText, cuiguanShenText, moleyingText, sanqiText, yuedeText, yuejiText, baijiText, shenhaoText, renshenShiText, tianfanText, siliText, tanbingText, yilongText, ershisishaText, shunniText, miemoText, shuihenText, yuguanShenText, jianchuBaijiText, yangzhaiSanyuanText, zhenfuText, zhenfuGongText, tianyiText, tiansheText, taisuiText, tianenText, wangxiangText, fanzhiText, huangwuText, zhaiFangText, liuyiText, sandeText, luowangText, jiaozhaiText, wenchangText, taijiText, jinyuText , taohuaText , guchenText , jieshaText , xiangciText , wuyueText , shangwuText , shenxiangWuguanText , liueText , santingText , datouxiuText , yuekongText , goujiaoText , yimaText , lushenText , maofaText , nvxiangText , nvguijianText , nvshiText , pinjiText , hezhiText , nvxingkuText , liuzhuangWuxingText , lzWuguanLiufuText , liuzhuangXiangkeText , yangrenText , shuzhuText , zaozaoText , pingjiText , shangliangText , qigongText , chufangText , cangkuText , anchuangText , zaochuangText , hezhangText , anjingText , zaojiuText , hejiangText , maizhuText , zhujuanText , jiqiText , ganzhiWuxingText , chuanjingText , kaigouText , xietuText , zuoceText , famuText , jinguText , xiayangText , zaiheText , geheText } from './extra.js';

/** 处理器名 → 出料函数 */
export const TEXT_OF = {
  'four-pillars': fourPillarsText,
  'luck-cycles': luckCyclesText,
  'chart-patterns': chartPatternsText,
  'symbolic-stars': symbolicStarsText,
  'purple-star': purpleStarText,
  transformations: transformationsText,
  'mystic-gates-hour': mysticGatesHourText,
  'mystic-gates-day': mysticGatesDayText,
  'mystic-gates-quarter': mysticGatesQuarterText,
  'mystic-gates-mirror': mysticGatesMirrorText,
  'mystic-gates-year-month': mysticGatesYearMonthText,
  'mystic-gates-flying': mysticGatesFlyingText,
  'mystic-gates-patterns': mysticGatesPatternsText,
  'six-ren': sixRenText,
  'six-ren-bifa': sixRenBifaText,
  'six-lines': sixLinesText,
  'six-lines-strength': sixLinesStrengthText,
  'plum-blossom': plumBlossomText,
  'flying-stars': flyingStarsText,
  'eight-mansions': eightMansionsText,
  almanac: almanacText,
  'lunisolar-convert': lunisolarConvertText,
  taixuan: taixuanText,
  'astrology-cn': astrologyCnText,
  fengshui: fengshuiText,
  jianchu: jianchuText,
  jinkoujue: jinkoujueText,
  dreams: dreamsText,
  lingqi: lingqiText,
  xiangs: xiangsText,
  naming: namingText,
  misc: miscText,
  'divination-slips': divinationSlipsText,
  kangxi: kangxiText,
  wuge: wugeText,
  guanyin: guanyinText,
  'taiyi-bamen': taiyiBamenText,
  kanyu: kanyuText,
  qizheng: qizhengText,
  'wuxing-dayi': wuxingDayiText,
  'jingfang-bagong': jingfangText,
  huozhulin: huozhulinText,
  bingjian: bingjianText,
  yanqin: yanqinText,
  ershisishan: shanxiangText,
  suixing: suixingText,
  yuxiaji: yuxiajiText,
  jinfujing: jinFuJingText,
  cuiguan: cuiguanText,
  renlun: renlunText,
  tianyu: tianyuText,
  guibu: guibuText,
  qingnang: qingnangText,
  xufu: xufuText,
  'liuren-jiang': liurenJiangText,
  'taiyi-jing': taiyiJingText,
  yuguan: yuguanText,
  shenxiang: shenxiangText,
  'qimen-yuan': qimenYuanText,
  'liuren-yuejiang': liurenYuejiangText,
  'liuren-changsheng': liurenChangshengText,
  zhaijing: zhaijingText,
  renshen: renshenText,
  nayin: nayinText,
  zhaifa: zhaifaText,
  'zhaifa-fangwei': zhaifaFangweiText,
  sanyuanlong: sanyuanLongText,
  'zhaifa-xing': zhaifaXingText,
  'yuxiaji-riji': yuxiajiRijiText,
  tiande: tiandeText,
  daozhang: daozhangText,
  sijing: sijingText,
  rudiyan: rudiyanText,
  xingxin: xingxinText,
  wulong: wulongText,
  yuzhao: yuzhaoText,
  zangshu: zangshuText,
  shiguan: shiguanText,
  liuzhuang: liuzhuangText,
  tianyuan: tianyuanText,
  tieguandao: tieguandaoText,
  gongdu: gongduText,
  shengqi: shengqiText,
  yangzhai: yangzhaiText,
  zhoubi: zhoubiText,
  rigao: rigaoText,
  'zhaifa-wuyao': zhaifaWuyaoText,
  'cuiguan-shen': cuiguanShenText,
  moleying: moleyingText,
  sanqi: sanqiText,
  yuede: yuedeText,
  yueji: yuejiText,
  baiji: baijiText,
  shenhao: shenhaoText,
  'renshen-shi': renshenShiText,
  tianfan: tianfanText,
  sili: siliText,
  tanbing: tanbingText,
  yilong: yilongText,
  ershisisha: ershisishaText,
  shunni: shunniText,
  miemo: miemoText,
  shuihen: shuihenText,
  'yuguan-shen': yuguanShenText,
  'jianchu-baiji': jianchuBaijiText,
  'yangzhai-sanyuan': yangzhaiSanyuanText,
  zhenfu: zhenfuText,
  'zhenfu-gong': zhenfuGongText,
  tianyi: tianyiText,
  tianshe: tiansheText,
  taisui: taisuiText,
  tianen: tianenText,
  wangxiang: wangxiangText,
  fanzhi: fanzhiText,
  huangwu: huangwuText,
  'zhai-fangwei': zhaiFangText,
  liuyi: liuyiText,
  sande: sandeText,
  luowang: luowangText,
  jiaozhai: jiaozhaiText,
  wenchang: wenchangText,
  taiji: taijiText,
  jinyu: jinyuText,
  taohua: taohuaText,
  guchen: guchenText,
  jiesha: jieshaText,
  xiangci: xiangciText,
  wuyue: wuyueText,
  shangwu: shangwuText,
  wuguan: shenxiangWuguanText,
  liue: liueText,
  santing: santingText,
  datouxiu: datouxiuText,
  yuekong: yuekongText,
  goujiao: goujiaoText,
  yima: yimaText,
  lushen: lushenText,
  'tieguandao-maofa': maofaText,
  nvxiang: nvxiangText,
  nvguijian: nvguijianText,
  nvshi: nvshiText,
  pinji: pinjiText,
  'tieguandao-hezhi': hezhiText,
  nvxingku: nvxingkuText,
  'liuzhuang-wuxing': liuzhuangWuxingText,
  'liuzhuang-wuguanliufu': lzWuguanLiufuText,
  'liuzhuang-xiangke': liuzhuangXiangkeText,
  yangren: yangrenText,
  shuzhu: shuzhuText,
  zaozao: zaozaoText,
  pingji: pingjiText,
  shangliang: shangliangText,
  qigong: qigongText,
  chufang: chufangText,
  cangku: cangkuText,
  anchuang: anchuangText,
  zaochuang: zaochuangText,
  hezhang: hezhangText,
  anjing: anjingText,
  zaojiu: zaojiuText,
  hejiang: hejiangText,
  maizhu: maizhuText,
  zhujuan: zhujuanText,
  jiqi: jiqiText,
  'ganzhi-wuxing': ganzhiWuxingText,
  chuanjing: chuanjingText,
  kaigou: kaigouText,
  xietu: xietuText,
  zuoce: zuoceText,
  famu: famuText,
  jingu: jinguText,
  xiayang: xiayangText,
  zaihe: zaiheText,
  gehe: geheText,
};

/**
 * analyzer 的生辰结构 → 出料层入参。
 * @param {{y,m,d,h,minute,gender,name}} b
 */
export function birthPack(b) {
  const bb = b || {};
  return {
    date: bb.y ? { year: bb.y, month: bb.m || null, day: bb.d || null } : null,
    time: bb.h != null ? { hour: bb.h, minute: bb.minute || 0 } : null,
    gender: bb.gender || 'male',
    name: bb.name || '',
    // 粒度标记：只给到年月（年家/月家）或只给到年份（命卦/飞星）时，出料层据此少写日期
    yearMonthOnly: !!bb.yearMonthOnly,
    yearOnly: !!bb.yearOnly,
  };
}

/** 包一层：每个出料函数只吃 birthPack 结构 */
export const TEXT_PACK = Object.create(null);
for (const k of Object.keys(TEXT_OF)) {
  const fn = TEXT_OF[k];
  TEXT_PACK[k] = (b, text) => fn(birthPack(b), text);
}
