/**
 * tests/uncited-books-14.test.js —— 第三十四辑：零引用底本续盘（九）与道藏忏仪/易学注疏/灯仪星表对拍
 *
 * 本辑按聚焦清单逐条核对剩余 341 部零引用底本中的道藏灯仪/忏仪/斋醮仪、上清符箓/斋仪、
 * 北斗/南斗/玄帝/慈明灯仪、易学注疏、堪舆通论、七政推步/乙巳占/开元占经等占候星表候选 80 部，
 * 不重新全库扫描。接入 13 部、7 个功能共 15 条新引用（原文命中 7、整书 8）：
 *   排梅花 3 部：周易集注（先天八卦数 8/8）、古周易订诂（先天八卦数 8/8）、
 *     周易函书约存（先天四正方位 4/8）
 *   查五行数 1 部：周易传义大全（生数/成数/方位/五行 5/5）
 *   查干支五行 7 部（复核补引）：周易传义大全（天干五行 5/5）、
 *     太上灵宝玉匮明真大斋言功仪/正一解卮醮仪/正一出官章仪/无上九霄玉清大梵紫微玄都雷霆玉经/
 *     太上老君混元三部符/太上洞玄灵宝五帝醮祭招真玉诀（五方/五帝/五色 5/5，混元三部符兼五季 5/5）
 *   看星命 1 部：上清紫微帝君南极元君玉经宝诀（五方五星 5/5）
 *   查八宫卦 1 部：周易集注（八宫六十四卦世次 61/64，3 卦名底本缺字）
 *   排六爻 1 部：周易参同契（八卦纳甲干 8/8）
 *   查禽星 1 部：北斗治法武威经（28 宿名 28/28）
 * 其余 67 部候选逐类记明未接入原因（见 docs/EVIDENCE-MAP.md / docs/CALIBER-NOTES.md 第三十四辑节）。
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { FEATURES } from '../src/core/features/registry.js';
import { WUXING_SHENGCHENG } from '../src/core/wuxing-dayi/index.js';
import { GAN_WUXING } from '../src/core/ganzhi-wuxing/index.js';
import { BAGONG } from '../src/core/jingfang-bagong/index.js';
import { NAJIA } from '../src/core/six-lines/tables.js';
import { YANQIN_28 } from '../src/core/yanqin/index.js';
import {
  wuxingDayiText, ganzhiWuxingText, qizhengText, jingfangText, yanqinText,
} from '../src/core/features/render/extra.js';
import { plumBlossomText, sixLinesText } from '../src/core/features/render/six-lines.js';

let pass = 0, fail = 0;
function eq(actual, expected, label) {
  const a = typeof actual === 'object' ? JSON.stringify(actual) : String(actual);
  const e = typeof expected === 'object' ? JSON.stringify(expected) : String(expected);
  if (a === e) pass += 1; else { fail += 1; console.error(`✗ ${label}: 期望 ${e}，实际 ${a}`); }
}
function ok(cond, label) { if (cond) pass += 1; else { fail += 1; console.error(`✗ ${label}`); } }

const DIR = new URL('../refs-texts/', import.meta.url);
const files = readdirSync(DIR);
const readBook = (title) => {
  const f = files.find((x) => x.startsWith(`《${title}》-`));
  if (!f) throw new Error('missing book ' + title);
  const raw = readFileSync(join(fileURLToPath(DIR), f), 'utf8');
  const i = raw.indexOf('\n---');
  return i < 0 ? raw : raw.slice(raw.indexOf('\n', i + 1) + 1);
};
const norm = (s) => s.replace(/[\s\u3000\u00a0]+/g, '');
const clean = (s) => norm(s).replace(/[，。、；：？！「」『』（）()《》〈〉·—－]/g, '');
const ent = { date: { year: 2024, month: 2, day: 10 }, time: { hour: 12 }, gender: 'male' };
const feature = (key) => FEATURES.find((x) => x.key === key);
const srcOf = (key) => feature(key).source || '';

/* ---------- 1. 周易集注：排梅花 先天八卦数 8/8 + 查八宫卦 61/64 ---------- */
{
  const body = clean(readBook('周易集注'));
  ok(body.includes(clean('干一□大阳上加一阳为干兊二□大阳上加一隂为兊离三□少隂上加一阳为离')), '周易集注：八卦图干一/兊二/离三原文在库（底本干/兊异写、竖排夹行照录）');
  ok(body.includes(clean('震四□少隂上加一隂为震巽五□少阳上加一阳为巽坎六□少阳上加一隂为坎')), '周易集注：八卦图震四/巽五/坎六原文在库');
  ok(body.includes(clean('艮七□大隂上加一阳为艮坤八□大隂上加一隂为坤')), '周易集注：八卦图艮七/坤八原文在库');
  const start = body.indexOf('八干一');
  const end = body.indexOf('八卦变六十四卦圗', start);
  const seg = body.slice(start, end);
  const seq = ['干一', '兊二', '离三', '震四', '巽五', '坎六', '艮七', '坤八'];
  let last = -1, n = 0;
  for (const x of seq) { const at = seg.indexOf(x); if (at > last) { n += 1; last = at; } }
  eq(n, 8, '周易集注：先天八卦数 8/8（干一/兑二/离三/震四/巽五/坎六/艮七/坤八）');
  ok(seg.includes('兊二') && !seg.includes('兑二'), '周易集注：八卦图底本作「兊」不作「兑」（照录）');

  // 八宫六十四卦世次：八卦变六十四卦图
  const s2 = body.indexOf('八卦变六十四卦圗□干一变');
  const e2 = body.indexOf('右八卦不过', s2);
  const seg2 = body.slice(s2, e2);
  const marks = [...seg2.matchAll(/□([干乾兑兊离震巽坎艮坤])[一二三四五六七八]变/g)];
  eq(marks.length, 8, '周易集注：八宫八图齐全');
  const NORM = { 干: '乾', 兊: '兑' };
  const FIX = { 遯: '遁', 頥: '颐' };
  const labels = ['初爻变', '二爻变', '三爻变', '四爻变', '五爻变', '复还四爻变', '归本卦'];
  let total = 0, same = 0; const missing = []; const bad = [];
  for (let k = 0; k < marks.length; k += 1) {
    const palace = NORM[marks[k][1]] || marks[k][1];
    const s = marks[k].index + marks[k][0].length;
    const e = k + 1 < marks.length ? marks[k + 1].index : seg2.length;
    const part = seg2.slice(s, e);
    const names = [palace];
    let pos = 0;
    for (const lab of labels) {
      const idx = part.indexOf(lab, pos);
      if (idx < 0) { names.push('?'); continue; }
      names.push(part.slice(pos, idx).replace(/[□【】]/g, ''));
      pos = idx + lab.length;
    }
    eq(names.length, 8, `周易集注：${palace}宫八世齐全`);
    for (let i = 0; i < 8; i += 1) {
      total += 1;
      const exp = BAGONG[palace][i];
      const got = names[i] ? (FIX[names[i]] || names[i]) : '';
      if (!got) missing.push([palace, i, exp]);
      else if (got === exp) same += 1;
      else bad.push([palace, i, got, exp]);
    }
  }
  eq(total, 64, '周易集注：八宫六十四卦可解析 64 位');
  eq(same, 61, '周易集注：八宫六十四卦世次 61/64 与 BAGONG 相符');
  eq(missing, [['离', 2, '鼎'], ['离', 4, '蒙'], ['艮', 5, '履']], '周易集注：缺字 3 卦为离宫二世鼎/四世蒙、艮宫五世履（底本「□□」照录）');
  eq(bad, [], '周易集注：61 位已见卦名与 BAGONG 无差异');
  ok(body.includes('离三变旅□初爻变□□二爻变') && body.includes('睽□四爻变□□五爻变'), '周易集注：底本缺字「□□」原文在库');
  ok(body.includes('遯') && body.includes('頥'), '周易集注：底本「遯/頥」异体照录');
  ok(srcOf('plum-blossom').includes('《周易集注·卷首上》'), '排梅花注册表出处含《周易集注·卷首上》');
  ok(srcOf('jingfang-bagong').includes('《周易集注·卷首上》'), '查八宫卦注册表出处含《周易集注·卷首上》');
  const pt = plumBlossomText(ent).text;
  ok(pt.includes('周易集注') && pt.includes('先天数 8/8'), '排梅花出料带《周易集注》先天数 8/8');
  const jf = jingfangText(ent, '').text;
  ok(jf.includes('周易集注·卷首上') && jf.includes('61/64'), '查八宫卦出料带《周易集注》61/64 对拍');
  ok(jf.includes('鼎') && jf.includes('蒙') && jf.includes('履'), '查八宫卦出料列缺字三卦鼎/蒙/履');
}

/* ---------- 2. 古周易订诂：排梅花 先天八卦数 8/8 ---------- */
{
  const body = clean(readBook('古周易订诂'));
  const q = '即干一坤八之象盖包兑二离三震四巽五坎六艮七于其中也';
  ok(body.includes(q), '古周易订诂：说卦传「干一坤八……包兑二离三震四巽五坎六艮七于其中」原文在库');
  const seq = ['干一', '兑二', '离三', '震四', '巽五', '坎六', '艮七', '坤八'];
  eq(seq.filter((x) => q.includes(x)).length, 8, '古周易订诂：先天八卦数 8/8');
  ok(srcOf('plum-blossom').includes('《古周易订诂·说卦传》'), '排梅花注册表出处含《古周易订诂·说卦传》');
  ok(plumBlossomText(ent).text.includes('古周易订诂'), '排梅花出料带《古周易订诂》');
}

/* ---------- 3. 周易函书约存：排梅花 先天四正方位 4/8 ---------- */
{
  const body = clean(readBook('周易函书约存'));
  const q = '今观此图干南坤北天地之所以定位也而乾坤之首易者拟之离东坎西天地徃来之交也';
  ok(body.includes(q), '周易函书约存：先天四图「干南坤北……离东坎西」原文在库');
  const fang = [['干', '南'], ['坤', '北'], ['离', '东'], ['坎', '西']];
  eq(fang.filter(([g, d]) => q.includes(g + d)).length, 4, '周易函书约存：先天四正方位 4/8（干南坤北离东坎西）');
  ok(!q.includes('震东北') && !q.includes('兑东南'), '周易函书约存：四维未分列（如实记 4/8）');
  ok(srcOf('plum-blossom').includes('《周易函书约存·先天四图》'), '排梅花注册表出处含《周易函书约存·先天四图》');
  const pt = plumBlossomText(ent).text;
  ok(pt.includes('周易函书约存') && pt.includes('四正方位 4/8'), '排梅花出料带《周易函书约存》四正方位 4/8');
}

/* ---------- 4. 周易传义大全：查五行数 5/5 + 查干支五行 天干五行 5/5 ---------- */
{
  const body = clean(readBook('周易传义大全'));
  const q1 = '河圗之位一与六共宗而居乎北二与七为朋而居乎南三与八同道而居乎东四与九为友而居乎西五与十相守而居乎中';
  const q2 = '天以一生水而地以六成之地以二生火而天以七成之天以三生木而地以八成之地以四生金而天以九成之天以五生土而地以十成之';
  ok(body.includes(q1), '周易传义大全：河图之位一六北/二七南/三八东/四九西/五十中原文在库');
  ok(body.includes(q2), '周易传义大全：天以一生水……天以五生土……地以十成之原文在库');
  const rows = [
    ['水', 1, 6, '北', '天以一生水而地以六成之', '一与六共宗而居乎北'],
    ['火', 2, 7, '南', '地以二生火而天以七成之', '二与七为朋而居乎南'],
    ['木', 3, 8, '东', '天以三生木而地以八成之', '三与八同道而居乎东'],
    ['金', 4, 9, '西', '地以四生金而天以九成之', '四与九为友而居乎西'],
    ['土', 5, 10, '中', '天以五生土而地以十成之', '五与十相守而居乎中'],
  ];
  let n = 0;
  for (const [wx, s, c, f, qq, fq] of rows) {
    const v = WUXING_SHENGCHENG[wx];
    if (v.生数 === s && v.成数 === c && v.方位 === f && body.includes(qq) && body.includes(fq)) n += 1;
  }
  eq(n, 5, '周易传义大全：生数/成数/方位/五行 5/5');
  const q3 = '在十于甲乙木丙丁火戊巳土庚辛金壬癸水便是相得';
  ok(body.includes(q3), '周易传义大全：「在十于甲乙木丙丁火戊巳土庚辛金壬癸水」原文在库（十于即十干、戊巳即戊己，照录）');
  const ganRows = [['甲乙', '木'], ['丙丁', '火'], ['戊巳', '土'], ['庚辛', '金'], ['壬癸', '水']];
  let gn = 0;
  for (const [gz, wx] of ganRows) {
    const chars = [...gz].map((c) => (c === '巳' ? '己' : c));
    if (q3.includes(gz) && chars.every((c) => GAN_WUXING[c] === wx)) gn += 1;
  }
  eq(gn, 5, '周易传义大全：天干五行 5/5（甲乙木/丙丁火/戊己土/庚辛金/壬癸水）');
  ok(srcOf('wuxing-dayi').includes('《周易传义大全·系辞传》'), '查五行数注册表出处含《周易传义大全·系辞传》');
  ok(srcOf('ganzhi-wuxing').includes('《周易传义大全·系辞传》'), '查干支五行注册表出处含《周易传义大全·系辞传》');
  const wt = wuxingDayiText(ent, '').text;
  ok(wt.includes('周易传义大全') && wt.includes('生数/成数/方位/五行 5/5'), '查五行数出料带《周易传义大全》5/5 对拍');
  const gt = ganzhiWuxingText(ent, '').text;
  ok(gt.includes('周易传义大全') && gt.includes('天干五行 5/5'), '查干支五行出料带《周易传义大全》天干五行 5/5');
}

/* ---------- 5. 太上灵宝玉匮明真大斋言功仪：查干支五行 5/5 ---------- */
{
  const body = clean(readBook('太上灵宝玉匮明真大斋言功仪'));
  const q = '谨上请东方青帝九气君南方赤帝三气君西方白帝七气君北方黑帝五气君中央黄帝一气君';
  ok(body.includes(q), '太上灵宝玉匮明真大斋言功仪：五方五帝原文在库');
  const rows = [['东方青帝', '青'], ['南方赤帝', '赤'], ['西方白帝', '白'], ['北方黑帝', '黑'], ['中央黄帝', '黄']];
  eq(rows.filter(([s, c]) => q.includes(s) && s.includes(c)).length, 5, '太上灵宝玉匮明真大斋言功仪：五方/五帝/五色 5/5');
  ok(srcOf('ganzhi-wuxing').includes('《太上灵宝玉匮明真大斋言功仪》'), '查干支五行注册表出处含《太上灵宝玉匮明真大斋言功仪》');
}

/* ---------- 6. 正一解卮醮仪：查干支五行 5/5（炁数异说不并入查醮宅五方） ---------- */
{
  const body = clean(readBook('正一解卮醮仪'));
  const q = '谨上请东方青帝九炁君南方赤帝三炁君西方白帝七炁君北方黑帝五炁君中央黄帝一炁君';
  ok(body.includes(q), '正一解卮醮仪：五方五帝原文在库');
  const rows = [['东方青帝', '青'], ['南方赤帝', '赤'], ['西方白帝', '白'], ['北方黑帝', '黑'], ['中央黄帝', '黄']];
  eq(rows.filter(([s, c]) => q.includes(s) && s.includes(c)).length, 5, '正一解卮醮仪：五方/五帝/五色 5/5');
  ok(q.includes('九炁君') && q.includes('三炁君') && q.includes('七炁君') && q.includes('五炁君') && q.includes('一炁君'), '正一解卮醮仪：五方帝君炁数 9/3/7/5/1 照录');
  ok(!srcOf('jiaozhai').includes('正一解卮醮仪'), '正一解卮醮仪：炁数异说仍不并入查醮宅五方');
  ok(srcOf('ganzhi-wuxing').includes('《正一解卮醮仪》'), '查干支五行注册表出处含《正一解卮醮仪》');
}

/* ---------- 7. 正一出官章仪：查干支五行 5/5（底本北帝黑帝照录） ---------- */
{
  const body = clean(readBook('正一出官章仪'));
  const q = '上请东方青帝南方赤帝西方白帝北帝黑帝中央黄帝等';
  ok(body.includes(q), '正一出官章仪：五方五帝原文在库');
  const rows = [['东方青帝', '青'], ['南方赤帝', '赤'], ['西方白帝', '白'], ['北帝黑帝', '黑'], ['中央黄帝', '黄']];
  eq(rows.filter(([s, c]) => q.includes(s) && s.includes(c)).length, 5, '正一出官章仪：五方/五帝/五色 5/5（底本作北帝黑帝）');
  ok(q.includes('北帝黑帝') && !q.includes('北方黑帝'), '正一出官章仪：底本「北帝黑帝」当作「北方黑帝」，照录不径改');
  ok(srcOf('ganzhi-wuxing').includes('《正一出官章仪》'), '查干支五行注册表出处含《正一出官章仪》');
}

/* ---------- 8. 无上九霄玉清大梵紫微玄都雷霆玉经：查干支五行 5/5 ---------- */
{
  const body = clean(readBook('无上九霄玉清大梵紫微玄都雷霆玉经'));
  const q = '中央黄帝东方青帝南方赤帝西方白帝北方黑帝';
  ok(body.includes(q), '无上九霄雷霆玉经：中央/东方/南方/西方/北方五帝原文在库');
  const rows = [['中央黄帝', '黄'], ['东方青帝', '青'], ['南方赤帝', '赤'], ['西方白帝', '白'], ['北方黑帝', '黑']];
  eq(rows.filter(([s, c]) => q.includes(s) && s.includes(c)).length, 5, '无上九霄雷霆玉经：五方/五帝/五色 5/5');
  ok(srcOf('ganzhi-wuxing').includes('《无上九霄玉清大梵紫微玄都雷霆玉经》'), '查干支五行注册表出处含《无上九霄玉清大梵紫微玄都雷霆玉经》');
}

/* ---------- 9. 太上老君混元三部符：查干支五行 五方/五帝/五色/五季 5/5 ---------- */
{
  const body = clean(readBook('太上老君混元三部符'));
  const rows = [
    ['东方青帝', '青', '春三月', '东方青帝符音属角驾青龙王木利宅出入称心如意主春三月'],
    ['南方赤帝', '赤', '夏三月', '南方赤帝符音属征利宅驾赤龙主夏三月'],
    ['西方白帝', '白', '秋三月', '西方白帝符音属商乘白龙利宅主秋三月'],
    ['北方黑帝', '黑', '冬三月', '北方黑帝符音属羽神勾陈从玄武利百神辟水母主冬三月'],
    ['中央黄帝', '黄', '收四季', '中央黄帝符音属宫神利宅摄四方吉昌除凶咎安宅十二神勾陈主收四季'],
  ];
  let n = 0;
  for (const [di, c, season, q] of rows) if (body.includes(q) && di.includes(c) && q.includes(season)) n += 1;
  eq(n, 5, '太上老君混元三部符：五方/五帝/五色/五季 5/5');
  ok(body.includes('东方起土太白代之') && body.includes('南方起土辰星代之') && body.includes('中央起土岁星代之') && body.includes('西方起土火星代之') && body.includes('北方起土土星代之'), '太上老君混元三部符：五方起土配星异说原文在库');
  ok(!srcOf('qizheng').includes('太上老君混元三部符'), '太上老君混元三部符：五方起土配星异说仍不并入看星命');
  ok(srcOf('ganzhi-wuxing').includes('《太上老君混元三部符·卷上》'), '查干支五行注册表出处含《太上老君混元三部符·卷上》');
}

/* ---------- 10. 太上洞玄灵宝五帝醮祭招真玉诀：查干支五行 5/5 ---------- */
{
  const body = clean(readBook('太上洞玄灵宝五帝醮祭招真玉诀'));
  const rows = [
    ['东', '苍帝君', '东方九气青天安宝华林青灵始老君、苍帝君'],
    ['南', '赤帝君', '南方三气丹天梵宝昌阳丹灵真老君、赤帝君'],
    ['中', '黄帝君', '中央元洞太帝之天玉宝元灵元老君、黄帝君'],
    ['西', '白帝君', '西方七气之天七宝金门皓灵皇老君、白帝君'],
    ['北', '黑帝君', '北方五气玄天洞阴朔单郁绝五灵玄老君、黑帝君'],
  ];
  eq(rows.filter(([d, di, q]) => body.includes(clean(q)) && clean(q).includes(d) && clean(q).includes(di)).length, 5, '太上洞玄灵宝五帝醮祭招真玉诀：五方/五帝/五色 5/5（东方作苍帝君）');
  ok(srcOf('ganzhi-wuxing').includes('《太上洞玄灵宝五帝醮祭招真玉诀》'), '查干支五行注册表出处含《太上洞玄灵宝五帝醮祭招真玉诀》');
}

/* ---------- 11. 上清紫微帝君南极元君玉经宝诀：看星命 五方五星 5/5 ---------- */
{
  const body = clean(readBook('上清紫微帝君南极元君玉经宝诀'));
  const rows = [
    ['西', '太白', '存西方太白星在面两眉上，名为玉珰紫阙'],
    ['北', '辰星', '次存北方辰星在天中帝乡玄宫'],
    ['东', '木星', '次存东方木星在洞关朱台'],
    ['南', '荧惑', '次存南方荧惑星在玉门华房'],
    ['中', '镇星', '次存中央镇星在金匮黄室长谷'],
  ];
  eq(rows.filter(([d, s, q]) => body.includes(clean(q)) && clean(q).includes(d) && clean(q).includes(s)).length, 5, '上清紫微帝君南极元君玉经宝诀：五方五星 5/5（东方作木星即岁星）');
  ok(srcOf('qizheng').includes('《上清紫微帝君南极元君玉经宝诀》'), '看星命注册表出处含《上清紫微帝君南极元君玉经宝诀》');
  const qt = qizhengText(ent, '').text;
  ok(qt.includes('上清紫微帝君南极元君玉经宝诀') && qt.includes('五方五星 5/5'), '看星命出料带《上清紫微帝君南极元君玉经宝诀》五方五星 5/5');
  ok(qt.includes('证据档：B'), '看星命出料维持 B 不夸大升 A');
}

/* ---------- 12. 周易参同契：排六爻 八卦纳甲干 8/8 ---------- */
{
  const body = clean(readBook('周易参同契'));
  ok(body.includes(clean('坎戊月精。离己日光')), '周易参同契：坎戊月精/离己日光原文在库');
  ok(body.includes(clean('三日出为爽。震庚受西方。八日兑受丁。上弦平如绳。十五干体就。盛满甲东方')), '周易参同契：震庚/兑丁/乾甲原文在库');
  ok(body.includes(clean('十六转受统。巽辛见平明。艮直于丙南。下弦二十三。坤乙三十日')), '周易参同契：巽辛/艮丙/坤乙原文在库');
  ok(body.includes(clean('壬癸配甲乙。乾坤括始终')), '周易参同契：壬癸配甲乙/乾坤括始终原文在库');
  const map = { 乾: '干', 坤: '坤', 震: '震', 巽: '巽', 坎: '坎', 离: '离', 艮: '艮', 兑: '兑' };
  // 原文或「卦名+干」连写，或夹一动词（乾体就甲东方/兑受丁/艮直于丙）
  const special = { 乾: '十五干体就。盛满甲东方', 兑: '八日兑受丁', 艮: '艮直于丙南' };
  let n = 0;
  for (const gua of Object.keys(NAJIA)) {
    const gan = NAJIA[gua].内[0][0];
    const g = map[gua];
    const hit = special[gua]
      ? body.includes(clean(special[gua])) && clean(special[gua]).includes(gan)
      : body.includes(g + gan);
    if (hit) n += 1;
  }
  eq(n, 8, '周易参同契：八卦纳甲干 8/8（乾甲/坤乙/震庚/巽辛/坎戊/离己/艮丙/兑丁）');
  ok(NAJIA.乾.外[0][0] === '壬' && NAJIA.坤.外[0][0] === '癸', '排六爻 NAJIA 乾坤外卦纳壬癸');
  ok(srcOf('six-lines').includes('《周易参同契》'), '排六爻注册表出处含《周易参同契》');
  const sl = sixLinesText(ent, '').text;
  ok(sl.includes('周易参同契') && sl.includes('八卦纳甲干 8/8'), '排六爻出料带《周易参同契》八卦纳甲干 8/8');
}

/* ---------- 13. 北斗治法武威经：查禽星 28 宿名 28/28 ---------- */
{
  const body = clean(readBook('北斗治法武威经'));
  const seg = body.slice(body.indexOf('角主人间雨泽'), body.indexOf('轸主晴') + 3).replace(/氏/g, '氐');
  const names = YANQIN_28.map((x) => x.宿);
  eq(names.length, 28, '查禽星 YANQIN_28 共 28 宿');
  eq(names.filter((x) => seg.includes(x)).length, 28, '北斗治法武威经：28 宿名 28/28（底本「氏」为「氐」OCR 异写）');
  ok(body.includes('氏主人间狂风'), '北斗治法武威经：底本「氏」字照录');
  ok(body.includes('管室璧奎娄四宿') && body.includes('管牛女虚危四宿'), '北斗治法武威经：北斗七星分辖二十八宿原文在库');
  ok(!srcOf('qizheng').includes('北斗治法武威经') && !srcOf('zhaifa-fangwei').includes('北斗治法武威经'), '北斗治法武威经：分辖/分野表不并入看星命/查宅方位');
  ok(srcOf('yanqin').includes('《北斗治法武威经》'), '查禽星注册表出处含《北斗治法武威经》');
  const yt = yanqinText(ent, '').text;
  ok(yt.includes('北斗治法武威经') && yt.includes('28/28'), '查禽星出料带《北斗治法武威经》28/28 对拍');
  ok(yt.includes('证据档：B'), '查禽星出料维持 B 不夸大升 A');
}

/* ---------- 14. 出料带新证与分级维持 ---------- */
{
  const wt = wuxingDayiText(ent, '').text;
  ok(wt.includes('证据档：B'), '查五行数出料维持 B 不夸大升 A');
  const gt = ganzhiWuxingText(ent, '').text;
  ok(gt.includes('太上灵宝玉匮明真大斋言功仪') && gt.includes('正一解卮醮仪') && gt.includes('正一出官章仪'), '查干支五行出料带言功仪/解卮醮仪/出官章仪新证');
  ok(gt.includes('无上九霄玉清大梵紫微玄都雷霆玉经') && gt.includes('太上老君混元三部符') && gt.includes('太上洞玄灵宝五帝醮祭招真玉诀'), '查干支五行出料带九霄雷霆玉经/混元三部符/五帝醮祭新证');
  ok(gt.includes('五方/五帝/五色 5/5') && gt.includes('五方/五帝/五色/五季 5/5'), '查干支五行出料带五方五帝五色与五季对拍');
  ok(gt.includes('证据档：B'), '查干支五行出料维持 B 不夸大升 A');
  const pt = plumBlossomText(ent).text;
  ok(pt.includes('周易集注') && pt.includes('古周易订诂') && pt.includes('周易函书约存'), '排梅花出料带三书新证');
  const jf = jingfangText(ent, '').text;
  ok(jf.includes('证据档：B'), '查八宫卦出料维持 B 不夸大升 A');
}

/* ---------- 15. 未接入 65 部候选不在功能出处（不硬挂引用） ---------- */
{
  const NOT_CITED = [
    // 道藏灯仪/上清符箓/北斗南斗玄帝慈明灯仪/斋醮忏仪 37 部（太上洞渊三昧神咒斋忏谢仪第三十五辑复核接入）
    '万灵灯仪', '三官灯仪', '九天三茅司命仙灯仪', '五显灵观大帝灯仪', '正一殟司辟毒神灯仪',
    '玉皇十七慈光灯仪', '黄箓九阳梵炁灯仪', '黄箓五苦轮灯仪', '黄箓破狱灯仪', '黄箓救苦十念仪',
    '黄箓救苦十斋转经仪', '黄箓斋十天尊仪', '上清天宝斋初夜仪', '上清洞玄明灯上经',
    '上清洞真元经五籍符', '上清琼宫灵飞六甲左右上符', '上清琼宫灵飞六甲箓', '上清辖落七元符',
    '北斗七元星灯仪', '北斗本命延寿灯仪', '南斗延寿灯仪', '玄帝灯仪', '慈明瑞象灯仪',
    '太上灵宝玉匮明真大斋忏方仪', '太上灵宝玉匮明真斋忏方仪', '正一法文经护国醮海品',
    '洞神三皇七十二君斋方忏仪', '太上洞渊三昧神咒斋十方忏仪', '金箓斋启坛仪', '玉箓资度设醮仪',
    '玉箓资度解坛仪', '无上黄箓大斋立成仪', '东岳大生宝忏', '太上救苦天尊说拔度血湖宝忏',
    '黄箓五老悼亡仪', '太上三洞神咒', '清微斋法',
    // 易学注疏 16 部（乾坤凿度第三十五辑复核接入查五行数）
    '周易本义', '周易正义', '周易集解', '周易注', '周易注疏', '周易略例', '伊川易传',
    '周易尚氏学', '周易程朱传义折衷', '周易本义通释', '周易本义集成', '周易稗疏', '周易孔义集说',
    '周易述', '仲氏易', '像象管见',
    // 堪舆通论 4 部
    '人子须知', '发微论', '儒门崇理折衷堪舆完孝录', '本地姜地理峦头诀',
    // 占候星表 8 部
    '七政推步', '乙巳占', '开元占经', '通占大象历星经', '盘天经', '简平仪说', '皇极经世书', '天原发微',
  ];
  eq(NOT_CITED.length, 65, '未接入候选共 65 部（80 部中 13 部接入，另太上洞渊三昧神咒斋忏谢仪、乾坤凿度第三十五辑复核接入）');
  const srcs = FEATURES.map((f) => f.source || '').join('\n');
  let bad = 0;
  for (const t of NOT_CITED) {
    if (srcs.includes(`《${t}》`) || srcs.includes(`《${t}·`)) { bad += 1; console.error(`  ✗ 未接入候选出现在功能出处：${t}`); }
  }
  eq(bad, 0, '未接入 65 部候选不在任何功能出处（不硬挂引用）');
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('uncited-books-14.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
