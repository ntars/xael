/**
 * src/core/features/render/independent.js —— 11 个独立术数模块的文本出料
 * 每个读 birthPack（历元 + 性别），调对应内核模块，格式化成中文多行文本，返回 {text}。
 * 内核规则与文献出处见各 src/core/<module>/index.js 文件头。
 *
 * 口径（2026-12 完善）：原先多处硬编码示例（太玄 2/2/1/1、八宅取子命、金口诀丙日、灵棋 1/1/1、
 *   签占 7/9/12、建除寅月寅日、五运六气甲年…）已全部改为按 birthPack 的年月日时实时起课。
 */
import { astrologyCn } from '../../astrology-cn/index.js';
import { fengshui } from '../../fengshui/index.js';
import { jianchu } from '../../jianchu/index.js';
import { jinkoujue } from '../../jinkoujue/index.js';
import { dreams, findDream } from '../../dreams/index.js';
import { loadJsonData } from '../../common/lazy-data.js';
import { lingqi } from '../../lingqi/index.js';
import { naming } from '../../naming/index.js';
import { taixuan } from '../../taixuan/index.js';
import { xiangs } from '../../xiangs/index.js';
import { misc } from '../../misc/index.js';
import { divinationSlips } from '../../divination-slips/index.js';
import { ZHI, BRANCHES } from '../../common/constants.js';
import {
  daySexagenary, daySexagenaryIndex, hourBranchIndex, hourSexagenary,
  monthBranchIndex, monthSexagenary, yearSexagenary,
} from '../../calendar/sexagenary.js';
import { monthGeneralOf } from '../../six-ren/tables.js';

const dot = (s) => String(s).replace(/。+$/g, '') + '。';
/** 缺月日时补中值（与八宅出料同口径：只给年份时按 6 月 15 日、12 时） */
const ymd = (d) => ({ y: d.year, m: d.month || 6, d: d.day || 15 });
const hourOf = (ent) => (ent && ent.time && ent.time.hour != null ? ent.time.hour : 12);
const minutesOf = (ent) => (ent && ent.time && ent.time.minute != null ? ent.time.minute : 0);

/** 太玄：冬至起首 + 方州部家立数 + 729 赞 */
export function taixuanText(ent) {
  const d = ent && ent.date;
  if (!d || !d.year) return { prompt: '请给一个历元（年月日），以太玄方州部家立数。' };
  const { y, m, d: dd } = ymd(d);
  const t = taixuan.shouOfDate(y, m, dd);
  if (!t) return { prompt: '历元无效，太玄起首需公历年月日。' };
  const xl = taixuan.xuanLiu(t.ciIdx, t.shouIdx);
  const L = [];
  L.push('【太玄起首】太玄历冬至起中首，每首九赞、一赞半日：' + y + '-' + m + '-' + dd
    + ' 距冬至 ' + t.days + ' 日 → 第 ' + t.shouIdx + ' 首「' + t.shouName + '」· ' + t.ciName
    + '（全经第 ' + t.ciNo + ' 赞）。');
  L.push('赞位：' + xl.位 + '，' + xl.首阴阳 + '家 → ' + xl.昼夜 + '。');
  L.push('方州部家四位三进制：3^4=' + taixuan.TOTAL_SHOU + ' 首，每首 ' + taixuan.CI_PER_SHOU
    + ' 赞，共 ' + taixuan.TOTAL_CI + ' 赞（《太玄经》「方州部家，三位疏成，陈其九九，以为数生……八十一首，岁事咸贞」）。');
  return { text: L.join('\n') };
}

/** 七政周天：五星周期 + 岁差 + 月相 + 禽象 */
export function astrologyCnText(ent) {
  const d = ent && ent.date;
  if (!d || !d.year) return { prompt: '请给一个历元（年月日），以七政周天周期立数。' };
  const { y, m, dd } = ymd(d);
  const yz = yearSexagenary(y, m, dd, hourOf(ent))[1];
  const L = [];
  L.push('【七政周天周期】月' + astrologyCn.ZHOU_TIAN.月.说.replace('而一周天', '一周天') + '、日金水一岁一周天、火二岁一周天、木' + astrologyCn.ZHOU_TIAN.木.说.replace('而一周天', '一周天') + '、土' + astrologyCn.ZHOU_TIAN.土.说.replace('而一周天', '一周天') + '。');
  const sc = astrologyCn.suiCha(y % 100 || 100);
  L.push('经星岁差：' + astrologyCn.SUI_CHA_SEC + ' 秒/年，百年累计约 ' + sc.度.toFixed(3) + ' 度。');
  L.push('岁支 ' + yz + ' → 禽象「' + astrologyCn.CHEN_QIN[yz] + '」（子鼠丑牛寅虎卯兔辰龙巳蛇午马未羊申猴酉鸡戌狗亥猪）。');
  L.push('口径：《御定星历考原》「月一月而一周天，木十二岁、土二十八岁而一周天，经星每年东行五十一秒是为岁差」。');
  L.push('参证：《事林广记前集·晦朔弦望》「初一为朔，十五为望……初七八……上弦……二十二三……下弦……三十日……谓之晦」——月相四段（朔/上弦/望/下弦）与初一/初七八/十五/二十二三相符；晦日并入朔，未单列。');
  L.push('参证（续）：《钦定仪象考成》「原载星辰循黄道行毎年约差五十一秒合七十年则差一度」——岁差 51 秒/年与本法相符（七十年差一度）；同书卷三十二十八宿分列四方 28/28 另见查禽星。');
  return { text: L.join('\n') };
}

/** 八宅：命卦 + 东西四宅 + 游年 */
export function fengshuiText(ent) {
  const d = ent && ent.date;
  if (!d || !d.year) return { prompt: '请给出生年份与性别，以八宅命卦立数。' };
  const g = ent.gender === 'female' ? '女' : '男';
  const lg = fengshui.lifeGuaOf(d.year, g);
  if (!lg) return { prompt: '出生年份无效，八宅命卦需公历年。' };
  const chart = fengshui.houseChart(lg.mingGua);
  const L = [];
  L.push('【八宅命卦】' + d.year + ' 年生' + g + ' → 命卦「' + lg.mingGua + '」（' + lg.yinYang + ' / ' + lg.zone + '，洛书 ' + lg.gong + ' 数）。');
  L.push('东四：坎离震巽；西四：乾坤艮兑。命卦配本命宅 → ' + fengshui.lifeHouseMatch(lg.mingGua, lg.mingGua).verdict + '。');
  L.push('坐' + lg.mingGua + '布八方：' + Object.entries(chart).map(([gong, s]) => fengshui.GONG_NAME[gong] + s).join('，') + '。');
  L.push('口径：《钦定协纪辨方书》「二老相配为西四宅、二少相配为东四宅，东西各自相配为吉、交错相配为凶」；游年按同书卷二大游年变卦翻卦法。');
  L.push('参证：《阳宅十书·論福元第二》「震巽坎離福德為東四位生人，乾坤艮兌福德為西四位生人」；《阳宅十书·論大遊年第三》大游年歌、《阳宅十书·吉星三》《阳宅十书·凶星五》《阳宅十书·九星禍福訣》与《玉匣記》大游年歌/九星所属阴阳凶吉并参（大游年歌 56 格全符）。');
  return { text: L.join('\n') };
}

/** 建除：十二神 + 黄黑道 + 忌日 + 三煞 */
export function jianchuText(ent) {
  const d = ent && ent.date;
  if (!d || !d.year) return { prompt: '请给一个历元（年月日），以建除十二神立数。' };
  const { y, m, d: dd } = ymd(d);
  const h = hourOf(ent), mi = minutesOf(ent);
  const mb = monthBranchIndex(y, m, dd, h, mi);
  const monthZhi = BRANCHES[mb].z;
  const dayGz = daySexagenary(y, m, dd);
  const dayZhi = dayGz[1];
  const jc = jianchu.jianchuOf(dayZhi, monthZhi);
  const aliases = jianchu.jianchuAliasesOf(jc, monthZhi, dayZhi);
  const L = [];
  L.push('【建除十二神】' + y + '-' + m + '-' + dd + ' 日柱 ' + dayGz + '，月建 ' + monthZhi
    + ' → 值神「' + jc + '」（' + jianchu.JIANCHU_LUCK[jc] + '道）。');
  L.push('本日建神：' + (jianchu.JIANCHU_MEANING[jc] || '')
    + (aliases.length ? '；同位异名：' + aliases.join('、') : '') + '。');
  L.push('月破：' + (jianchu.monthBreakOf(monthZhi, dayZhi) ? '是（月建冲日）' : '否')
    + '；杨公忌：' + (jianchu.yangGongJi(m, dd) ? '是' : '否') + '。');
  L.push('三煞：年支 ' + yearSexagenary(y, m, dd, h)[1] + ' → ' + jianchu.sanShaOf(yearSexagenary(y, m, dd, h)[1]).join('') + '。');
  L.push('口径：《钦定协纪辨方书》「其法从月建上起建……建破平收黑、除危定执黄、成开皆可用、闭破不相当」。');
  return { text: L.join('\n') };
}

/** 金口诀：四位 + 贵神 + 元遁 */
export function jinkoujueText(ent) {
  const d = ent && ent.date;
  if (!d || !d.year) return { prompt: '请给一个历元（年月日时），以金口诀四位立数。' };
  const { y, m, d: dd } = ymd(d);
  const h = hourOf(ent), mi = minutesOf(ent);
  const dayGz = daySexagenary(y, m, dd);
  const dayGan = dayGz[0];
  const hourIdx = hourBranchIndex(h);
  const diFen = ZHI[hourIdx];
  const yjIdx = monthGeneralOf(y, m, dd, h);
  const yueJiang = ZHI[((yjIdx % 12) + 12) % 12];
  const pos = jinkoujue.fourPositions(dayGan, m, hourIdx, diFen);
  const L = [];
  L.push('【金口诀四位】' + y + '-' + m + '-' + dd + ' 日柱 ' + dayGz + '，时支 ' + diFen
    + ' → 地分 ' + pos.diFen + '／月将 ' + yueJiang + '／贵神 ' + pos.guiShen + '／人元 ' + pos.renYuan + '。');
  L.push('天乙贵神：' + dayGan + '日' + pos.day + '贵在「' + pos.gui + '」，'
    + (pos.dir > 0 ? '顺行' : '逆行') + '数至地分 → ' + pos.guiShen + '。');
  L.push('五子元遁：' + dayGan + '日子时起「' + jinkoujue.yuziOf(dayGan) + '」，遁至地分 ' + diFen
    + ' 得人元「' + pos.renYuan + '」；本时干支 ' + pos.hourGanZhi + '。');
  L.push('贵神类象：' + pos.guiShen + ' —— ' + (jinkoujue.TIANJIANG[pos.guiShen]?.类象 || '') + '。');
  L.push('口径：《六壬神课金口诀》「凡课有四位……三贵神是天乙贵神，照甲戊庚日牛羊之例，取昼夜以行顺逆。四人元是五子元遁」。');
  return { text: L.join('\n') };
}

/** 梦占：四法 + 梦象 + 起卦 */
const DREAM_STOP = [
  '梦占四法梦象', '周公解梦', '梦占四法', '梦占', '解梦占',
  '查周公解梦', '查解梦', '解梦',
  '做梦', '梦见', '梦到', '梦', '是什么', '什么意思', '什么', '意思', '表示', '说明',
  '查一下', '查', '解', '请问', '请', '的', '是', '了', '我', '最近', '老是', '总是', '一直',
];

/** 从问句抽梦境关键词（去掉「梦见/解梦/是什么」等固定问法） */
function dreamTerm(text) {
  let t = String(text || '');
  for (const s of DREAM_STOP.slice().sort((a, b) => b.length - a.length)) t = t.split(s).join(' ');
  t = t.replace(/[0-9０-９]+/g, ' ').replace(/[\u{3000}-\u{303f}\u{ff00}-\u{ffef}]/gu, ' ');
  const chars = (t.match(/\p{Script=Han}/gu) || []).join('').slice(0, 12);
  // 只剩年月日时分秒这类日期残字 → 不算梦境关键词
  return /^[年月日时分秒时刻点号]+$/.test(chars) ? '' : chars.trim();
}

/** 解梦：问到具体梦象时查 4686 条《周公解梦》词库，否则列梦占四法要目 */
export async function dreamsText(ent, text) {
  const d = ent && ent.date;
  const term = dreamTerm(text);
  if (term) {
    let ds = null;
    try { ds = await loadJsonData('dreams.json'); } catch { ds = null; }
    const hits = ds ? findDream(term, ds, 4) : [];
    if (hits.length) {
      const L = [];
      L.push(`【周公解梦词库】按字面检索 ${ds.length} 条民间梦象，本次命中 ${hits.length} 条。`);
      for (const h of hits) {
        const a = String(h.a || '').replace(/\s+/g, ' ').trim();
        const cut = a.length > 220 ? a.slice(0, 220) + '…' : a;
        L.push(`梦象「${h.q}」：${cut}`);
      }
      L.push('口径：《周公解梦》民间汇编本逐条梦象（证据档 C），与梦占四法、梦物五行生克分流，不互相改写。');
      return { text: L.join('\n') };
    }
  }
  if (!d || !d.year) return { prompt: '请给一个历元，以梦占四法立数；或直接给梦境关键词（如「解梦 蛇」）。' };
  const L = [];
  L.push('【梦占四法】意断/物象/字解/音叶（《三命通会》「或以意断、或以物象、或以字解、或以音叶」）。');
  L.push('天象梦：飞上天=' + dreams.dreamJudge('飞上天') + '、五色云=' + dreams.dreamJudge('五色云') + '、云开日出=' + dreams.dreamJudge('云开日出') + '。');
  L.push('动物梦：龙=' + dreams.dreamJudge('龙') + '、鱼=' + dreams.dreamJudge('鱼') + '；地象梦：地动=' + dreams.dreamJudge('地动') + '、地裂=' + dreams.dreamJudge('地裂') + '。');
  L.push('梦物五行：梦水(水)对我(木) → ' + dreams.dreamShengKe('水', '木') + '；数 8 起卦 → ' + dreams.dreamToGua(8).gua + '卦。');
  L.push('口径：《周公解梦》逐条梦象吉凶（民间汇编，列 C 档）；问句带具体梦象（如「解梦 蛇」）即查 4686 条词库。');
  return { text: L.join('\n') };
}

/** 灵棋：三经四纬 + 64 式（以历元日序、时支立三数） */
export function lingqiText(ent) {
  const d = ent && ent.date;
  if (!d || !d.year) return { prompt: '请给一个历元，以灵棋三经四纬构卦。' };
  const { y, m, d: dd } = ymd(d);
  const n = daySexagenaryIndex(y, m, dd);
  const hbr = hourBranchIndex(hourOf(ent));
  const a = (n % 4) + 1;
  const b = (Math.floor(n / 4) % 4) + 1;
  const c = (hbr % 4) + 1;
  const s = lingqi.lingQiShi(a, b, c);
  const gn = lingqi.guaNameOf(a, b, c);
  const L = [];
  L.push('【灵棋三经四纬】三枚（上君/中臣/下民）各 1-4 点（少阳/少阴/太阳/老阴）。');
  L.push('历元起数 ' + a + '/' + b + '/' + c + ' → 式 ' + s.shi + '（' + s.wei.join('/') + '，' + s.yin.join('/') + '）→ ' + gn.名 + '卦（' + gn.象 + '之象）。');
  L.push('阴阳得敌：1-2 耦（同气悦）、3-4 敌（相克争）；纯少阳 → ' + lingqi.shiVerdict(a, b, c).verdict + '。');
  L.push('六十四式 = 4×4×4（加变卦共 124 卦）。');
  L.push('口径：《灵棋经》「以三为经、四为纬……第一大通卦【一上一中一下升腾之象】」；本出料以历元日序与时支起三数，实际占课以掷子为准。');
  return { text: L.join('\n') };
}

/** 命书相书：五行局 + 五官 + 三停 + 骨格 */
export function xiangsText(ent) {
  const d = ent && ent.date;
  if (!d || !d.year) return { prompt: '请给一个历元，以相法五行五官立数。' };
  const L = [];
  L.push('【相法五行局】' + Object.entries(xiangs.FIVE_WX_FORM).map(([k, v]) => k + v.性).join('、') + '。');
  L.push('五官配五行：耳' + xiangs.FIVE_ORGANS.耳.五行 + '/眉' + xiangs.FIVE_ORGANS.眉.五行 + '/眼' + xiangs.FIVE_ORGANS.眼.五行 + '/鼻' + xiangs.FIVE_ORGANS.鼻.五行 + '/口' + xiangs.FIVE_ORGANS.口.五行 + '。');
  L.push('三停：上(额)少年/中(鼻)中年/下(颏)老景；三停平 → ' + xiangs.sanTingVerdict(3, 3, 3).断 + '。');
  L.push('五岳：额南/左颧东/右颧西/地阁北/中岳；俱朝 → ' + xiangs.wuyueCao({ 1: 1, 2: 1, 3: 1, 4: 1, 5: 1 }).断 + '。');
  L.push('骨格：龙骨' + xiangs.BONE_GRADE.龙骨 + '、皮薄骨高' + xiangs.BONE_GRADE.皮薄骨高 + '。');
  L.push('口径：《神相全编》「先观骨格、次看五行……五岳俱朝贵压朝班」；《柳庄相法》部位旺气定五行。');
  L.push('参证：《鬼谷子神奇相法全书·纯阳相法入门第一》五形（金形方正色洁白、木形瘦直骨节坚、水形圆厚重而黑、火形丰锐赤焦燥、土形敦厚色黄光）与三停、五岳四渎条文在库，五形名目与本模块五行局相合。');
  return { text: L.join('\n') };
}

/** 命名：天干方位 + 五行五常 + 补缺（按生辰四柱） */
export function namingText(ent) {
  const d = ent && ent.date;
  if (!d || !d.year) return { prompt: '请给一个历元，以命名天干方位立数。' };
  const { y, m, d: dd } = ymd(d);
  const h = hourOf(ent), mi = minutesOf(ent);
  const yg = yearSexagenary(y, m, dd, h);
  const mg = monthSexagenary(y, m, dd, h, mi);
  const dg = daySexagenary(y, m, dd);
  const hg = hourSexagenary(dg[0], h);
  const gans = yg[0] + mg[0] + dg[0] + hg[0];
  const zhis = yg[1] + mg[1] + dg[1] + hg[1];
  const missing = naming.missingWx(gans, zhis);
  const L = [];
  L.push('【十干方位】' + Object.entries(naming.GAN_DIR).map(([k, v]) => k + v).join('、') + '（东方甲乙、南方丙丁、西方庚辛、北方壬癸、中央戊己）。');
  L.push('五行五常：' + Object.entries(naming.WX_WANG).map(([k, v]) => k + v).join('、') + '（木仁/火礼/土信/金义/水智）。');
  L.push('四柱 ' + yg + '·' + mg + '·' + dg + '·' + hg + ' → 五行缺 ' + (missing.length ? missing.join('、') : '无（五行俱全）') + '，补其行字。');
  L.push('卦德配名：乾=' + naming.GUA_DE.乾 + '、坤=' + naming.GUA_DE.坤 + '、震=' + naming.GUA_DE.震 + '。');
  L.push('口径：《三命通会》「东方甲乙南方丙丁……五行之位也」「水者其性智、火者其性礼、木者其性仁、金者其性义、惟土主信」。');
  return { text: L.join('\n') };
}

/** 五运六气：生成数 + 六气 + 司天在泉（按生辰年干支） */
export function miscText(ent) {
  const d = ent && ent.date;
  if (!d || !d.year) return { prompt: '请给一个历元（年干支），以五运六气立数。' };
  const { y, m, dd } = ymd(d);
  const yGz = yearSexagenary(y, m, dd, hourOf(ent));
  const yGan = yGz[0], yZhi = yGz[1];
  const aw = misc.ageWx(yGan);
  const sT = misc.siTianZaiQuan(yZhi);
  const L = [];
  L.push('【五运生成数】' + Object.entries(misc.SHENG_CHENG).map(([k, v]) => k + '生' + v.生 + '成' + v.成).join('、') + '。');
  L.push('岁运：' + yGz + ' 年，岁干 ' + yGan + ' → ' + (aw ? aw.判 : '—') + '（阳干太过取成数、阴干不及取生数）。');
  L.push('六气：' + Object.entries(misc.LIUQI).map(([k, v]) => k + v.气).join('、') + '。');
  L.push('司天在泉：岁支 ' + yZhi + ' → 司天 ' + sT.司天 + '（' + sT.司天气 + '）／在泉 ' + sT.在泉 + '（' + sT.在泉气 + '）。');
  L.push('口径：《三命通会》「正化者从本生数、对化者从标成数；太过者其数成、不及者其数生」。');
  return { text: L.join('\n') };
}

/** 签占：诸葛神数 + 灵签（以历元日序起三字笔画） */
export function divinationSlipsText(ent) {
  const d = ent && ent.date;
  if (!d || !d.year) return { prompt: '请给一个历元，以签占诸葛神数立数。' };
  const { y, m, d: dd } = ymd(d);
  const n = daySexagenaryIndex(y, m, dd);
  const a = (n % 9) + 1;
  const b = ((n * 3) % 9) + 1;
  const c = ((n * 7) % 9) + 1;
  const q = divinationSlips.guigeqian(a, b, c);
  const L = [];
  L.push('【诸葛神数报字】历元起三字笔画 ' + a + '/' + b + '/' + c + ' → 百十个 ' + q.百 + q.十 + q.个 + ' = ' + q.total + ' → 减 384 → 第 ' + q.slip + ' 签。');
  L.push('签诗（第 ' + q.slip + ' 签）：' + (divinationSlips.signText(q.slip) || '（库内仅录前六签签诗，此签见《秘本诸葛神数》全本）') + '。');
  L.push('灵签圣意：' + Object.entries(divinationSlips.SHENGYI).map(([k, v]) => k + v).join('、') + '。');
  L.push('吉凶等第：上上' + divinationSlips.GRADE.上上.断 + '／下下' + divinationSlips.GRADE.下下.断 + '。');
  L.push('口径：《秘本诸葛神数》「以三字为度，第一字作百数……减三百八十四」；《护国嘉济江东王灵签》圣意分项。实际占课以报字笔画为准。');
  return { text: L.join('\n') };
}
