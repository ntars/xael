/**
 * tests/uncited-books-13.test.js —— 第三十三辑：零引用底本续盘（八）与道藏忏仪/易学注疏/堪舆对拍
 *
 * 本辑按聚焦清单逐条核对剩余 348 部零引用底本中的道藏灯仪/忏仪/符箓/斋醮仪、
 * 易学注疏、命理/丹道/堪舆/占候候选 67 部（道藏 31、易学 21、命理/丹道/堪舆/占候 15），
 * 不重新全库扫描。接入 7 部、4 个功能共 10 条新引用（原文命中 9、整书 1）：
 *   查五行数 4 部：铜符铁卷（生数 5/5）、三易备遗（生数/成数/方位 5/5）、
 *     周易洗心（生数/成数/方位 5/5）、神峰通考（生数 5/5）
 *   排梅花 2 部：三易备遗（先天八卦数 8/8、四正方位 4/8）、周易洗心（先天八卦数 8/8）
 *   查干支五行 2 部：太上灵宝朝天谢罪大忏（五岳/五帝/五色 5/5）、
 *     紫皇炼度玄科（五帝/五行/五色/地支四正+中 5/5，整书）
 *   查宅方位 1 部：地理辨惑（九宫配卦 9/9、九星色彩 9/9；三元九运异说并存）
 * 其余 60 部候选逐类记明未接入原因（见 docs/EVIDENCE-MAP.md / docs/CALIBER-NOTES.md 第三十三辑节）。
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { FEATURES } from '../src/core/features/registry.js';
import { WUXING_SHENGCHENG } from '../src/core/wuxing-dayi/index.js';
import { ZHI_WUXING } from '../src/core/ganzhi-wuxing/index.js';
import { GUA_STAR } from '../src/core/zhaifa-fangwei/index.js';
import { wuxingDayiText, ganzhiWuxingText, zhaifaFangweiText } from '../src/core/features/render/extra.js';
import { plumBlossomText } from '../src/core/features/render/six-lines.js';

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

/* ---------- 1. 铜符铁卷：查五行数 生数 5/5 ---------- */
{
  const nb = clean(readBook('铜符铁卷'));
  const quote = '书八卦符水一火二木三金四土五';
  ok(nb.includes(quote), '铜符铁卷：坛台直义「书八卦符，水一火二木三金四土五」原文在库');
  const rows = [['水', '一', 1], ['火', '二', 2], ['木', '三', 3], ['金', '四', 4], ['土', '五', 5]];
  let n = 0;
  for (const [wx, num, s] of rows) if (WUXING_SHENGCHENG[wx].生数 === s && quote.includes(wx + num)) n += 1;
  eq(n, 5, '铜符铁卷：五行生数 5/5（水一火二木三金四土五）');
  ok(!quote.includes('成') && !quote.includes('北') && !quote.includes('南'), '铜符铁卷：仅生数，成数/方位未列（如实记）');
  ok(srcOf('wuxing-dayi').includes('《铜符铁卷·坛台直义》'), '查五行数注册表出处含《铜符铁卷·坛台直义》');
}

/* ---------- 2. 三易备遗：查五行数 + 排梅花（复核补引） ---------- */
{
  const nb = clean(readBook('三易备遗'));
  const q1 = '洛书之数五十有五天一生水成之者地六地二生火成之者天七天三生木成之者地八地四生金成之者天九天五生土成之者地十';
  const q2 = '一与六合于北二与七合于南三与八合于东四与九合于西五与十合于中';
  ok(nb.includes(q1), '三易备遗：河圗洛书生成数原文在库');
  ok(nb.includes(q2), '三易备遗：一六北/二七南/三八东/四九西/五十中原文在库');
  const rows = [
    ['水', 1, 6, '北', '天一生水成之者地六'],
    ['火', 2, 7, '南', '地二生火成之者天七'],
    ['木', 3, 8, '东', '天三生木成之者地八'],
    ['金', 4, 9, '西', '地四生金成之者天九'],
    ['土', 5, 10, '中', '天五生土成之者地十'],
  ];
  let n = 0;
  for (const [wx, s, c, f, q] of rows) {
    const v = WUXING_SHENGCHENG[wx];
    if (nb.includes(q) && v.生数 === s && v.成数 === c && v.方位 === f) n += 1;
  }
  eq(n, 5, '三易备遗：生数/成数/方位 5/5');
  ok(nb.includes('圗之数四十有五书之数五十有五'), '三易备遗：底本以 45 为河图、55 为洛书（与朱子异说，照录）');
  ok(nb.includes('左位之卦自干一右旋至兊二离三震四右位之卦自巽五左旋至坎六艮七坤八'), '三易备遗：图书述意先天八卦数原文在库（底本干/兊异写）');
  const xt = '左位之卦自干一右旋至兊二离三震四右位之卦自巽五左旋至坎六艮七坤八'
    .replace(/干/g, '乾').replace(/兊/g, '兑');
  const seq = ['乾一', '兑二', '离三', '震四', '巽五', '坎六', '艮七', '坤八'];
  eq(seq.filter((x) => xt.includes(x)).length, 8, '三易备遗：先天八卦数 8/8（乾一兑二离三震四巽五坎六艮七坤八）');
  const fq = '圣人则河圗以定八卦干南坤北离东坎西震巽艮兊居四维者';
  ok(nb.includes(fq), '三易备遗：图书述意四正方位原文在库');
  const fang = [['乾', '南'], ['坤', '北'], ['离', '东'], ['坎', '西']];
  eq(fang.filter(([g, d]) => fq.replace(/干/g, '乾').includes(g + d)).length, 4, '三易备遗：先天四正方位 4/8（乾南坤北离东坎西）');
  ok(!fq.includes('震东北') && !fq.includes('兑东南'), '三易备遗：四维未分列（如实记 4/8）');
  ok(srcOf('wuxing-dayi').includes('《三易备遗·河圗洛书》'), '查五行数注册表出处含《三易备遗·河圗洛书》');
  ok(srcOf('plum-blossom').includes('《三易备遗·圗书述意》'), '排梅花注册表出处含《三易备遗·圗书述意》');
}

/* ---------- 3. 周易洗心：查五行数 + 排梅花（复核补引） ---------- */
{
  const nb = clean(readBook('周易洗心'));
  const q = '河图之数天一生水地六成之而居北地二生火天七成之而居南天三生木地八成之而居东地四生金天九成之而居西天五生土地十成之而居中';
  ok(nb.includes(q), '周易洗心：河图生成数原文在库');
  const rows = [
    ['水', 1, 6, '北', '天一生水地六成之而居北'],
    ['火', 2, 7, '南', '地二生火天七成之而居南'],
    ['木', 3, 8, '东', '天三生木地八成之而居东'],
    ['金', 4, 9, '西', '地四生金天九成之而居西'],
    ['土', 5, 10, '中', '天五生土地十成之而居中'],
  ];
  let n = 0;
  for (const [wx, s, c, f, qq] of rows) {
    const v = WUXING_SHENGCHENG[wx];
    if (nb.includes(qq) && v.生数 === s && v.成数 === c && v.方位 === f) n += 1;
  }
  eq(n, 5, '周易洗心：生数/成数/方位 5/5');
  ok(nb.includes('其左干一兑二离三震四其右防五坎六艮七坤八'), '周易洗心：读易法先天八卦数原文在库（底本「防」为巽之异写）');
  const xt = '其左干一兑二离三震四其右防五坎六艮七坤八'.replace(/干/g, '乾').replace(/防/g, '巽');
  const seq = ['乾一', '兑二', '离三', '震四', '巽五', '坎六', '艮七', '坤八'];
  eq(seq.filter((x) => xt.includes(x)).length, 8, '周易洗心：先天八卦数 8/8');
  ok(srcOf('wuxing-dayi').includes('《周易洗心·读易法》'), '查五行数注册表出处含《周易洗心·读易法》');
  ok(srcOf('plum-blossom').includes('《周易洗心·读易法》'), '排梅花注册表出处含《周易洗心·读易法》');
}

/* ---------- 4. 神峰通考：查五行数 生数 5/5（复核补引） ---------- */
{
  const nb = clean(readBook('神峰通考'));
  const q = '夫金木水火土原天一生水地二生火即以水一火二木三金四土五次第列之';
  ok(nb.includes(q), '神峰通考：五星谬说类五行生数原文在库');
  const rows = [['水', 1], ['火', 2], ['木', 3], ['金', 4], ['土', 5]];
  eq(rows.filter(([wx, s]) => WUXING_SHENGCHENG[wx].生数 === s && q.includes(`${wx}${['一', '二', '三', '四', '五'][s - 1]}`)).length, 5, '神峰通考：生数 5/5');
  ok(!q.includes('成') && !q.includes('北'), '神峰通考：仅生数，成数/方位未列（在驳纳音段中列生数次序，照录）');
  ok(srcOf('wuxing-dayi').includes('《神峰通考·五星谬说类》'), '查五行数注册表出处含《神峰通考·五星谬说类》');
}

/* ---------- 5. 太上灵宝朝天谢罪大忏：查干支五行 五岳/五帝/五色 5/5 ---------- */
{
  const nb = clean(readBook('太上灵宝朝天谢罪大忏'));
  const rows = [
    ['东', '泰山', '青', '东岳泰山青帝真君'],
    ['南', '衡山', '赤', '南岳衡山赤帝真君'],
    ['西', '华山', '白', '西岳华山白帝真君'],
    ['北', '常山', '黑', '北岳常山黑帝真君'],
    ['中', '嵩山', '黄', '中岳嵩山黄帝真君'],
  ];
  let n = 0;
  for (const [fang, yue, color, q] of rows) if (nb.includes(q) && q.includes(fang + '岳') && q.includes(yue) && q.includes(color + '帝')) n += 1;
  eq(n, 5, '太上灵宝朝天谢罪大忏：五岳/五帝/五色 5/5');
  ok(nb.includes('北岳常山黑帝真君'), '太上灵宝朝天谢罪大忏：底本北岳作常山（恒山讳改）照录');
  ok(srcOf('ganzhi-wuxing').includes('《太上灵宝朝天谢罪大忏·卷之一》'), '查干支五行注册表出处含《太上灵宝朝天谢罪大忏·卷之一》');
}

/* ---------- 6. 紫皇炼度玄科：查干支五行 五帝/五行/五色/地支四正+中 5/5（整书） ---------- */
{
  const nb = clean(readBook('紫皇炼度玄科'));
  const q = '青帝护魂卯肝木长荣赤帝养炁午心火光亨白帝侍魄酉肺金生成黑帝通血子肾水澄清黄帝中主中脾土安宁';
  ok(nb.includes(q), '紫皇炼度玄科：五方五帝/五行/五脏原文在库');
  const rows = [
    ['青帝', '卯', '木', '肝'], ['赤帝', '午', '火', '心'], ['白帝', '酉', '金', '肺'],
    ['黑帝', '子', '水', '肾'], ['黄帝', '中', '土', '脾'],
  ];
  let n = 0;
  for (const [di, zhi, wx, zang] of rows) {
    const okZhi = zhi === '中' ? true : ZHI_WUXING[zhi] === wx;
    if (q.includes(di) && q.includes(zang) && okZhi && q.includes(zang + wx)) n += 1;
  }
  eq(n, 5, '紫皇炼度玄科：五帝/五行/地支四正+中 5/5');
  ok(['青', '赤', '白', '黑', '黄'].every((c) => q.includes(c + '帝')), '紫皇炼度玄科：五色 5/5（青赤白黑黄帝）');
  ok(srcOf('ganzhi-wuxing').includes('《紫皇炼度玄科》'), '查干支五行注册表出处含《紫皇炼度玄科》');
  ok(!srcOf('qizheng').includes('紫皇炼度玄科'), '紫皇炼度玄科：五星列照非标准五星名，不并入看星命');
}

/* ---------- 7. 地理辨惑：查宅方位 九宫配卦 9/9、九星色彩 9/9（复核补引） ---------- */
{
  const nb = clean(readBook('地理辨惑'));
  const q = '其言后天也坎一坤二震三为上元三运巽四中五干六为中元三运兑七艮八离九为下元三运';
  ok(nb.includes(q), '地理辨惑：二十一问后天九宫配卦原文在库');
  const qn = q.replace(/干/g, '乾');
  const guaNum = [['坎', 1], ['坤', 2], ['震', 3], ['巽', 4], ['中', 5], ['乾', 6], ['兑', 7], ['艮', 8], ['离', 9]];
  const numName = ['一', '二', '三', '四', '五', '六', '七', '八', '九'];
  let n = 0;
  for (const [g, num] of guaNum) {
    const star = GUA_STAR[g] && GUA_STAR[g].星;
    if (qn.includes(g + numName[num - 1]) && star && star.startsWith(numName[num - 1])) n += 1;
  }
  eq(n, 9, '地理辨惑：九宫配卦 9/9（坎一坤二震三巽四中五乾六兑七艮八离九）');
  const q2 = '如一白运之地可管百六十年二黑运之地可管百四十年三碧运之地可管百二十年四绿运之地可管五十年六白运之地可管五十年七赤运之地与八白九紫运之地俱各管六十年至于五黄运中';
  ok(nb.includes(q2), '地理辨惑：二十六问九星色彩原文在库');
  const stars = Object.values(GUA_STAR).map((x) => x.星);
  eq(stars.filter((s) => q2.includes(s)).length, 9, '地理辨惑：九星色彩 9/9（一白二黑三碧四绿五黄六白七赤八白九紫）');
  ok(nb.includes('可管百六十年'), '地理辨惑：三元九运管年异说（一白160年等）原文在库，与通行二十年一运异');
  ok(!nb.includes('壬子癸为坎'), '地理辨惑：无二十四山全表（如实记）');
  ok(srcOf('zhaifa-fangwei').includes('《地理辨惑·二十一问》'), '查宅方位注册表出处含《地理辨惑·二十一问》');
  ok(srcOf('zhaifa-fangwei').includes('《地理辨惑·二十六问》'), '查宅方位注册表出处含《地理辨惑·二十六问》');
}

/* ---------- 8. 出料带新证 ---------- */
{
  const wt = wuxingDayiText(ent, '').text;
  ok(wt.includes('铜符铁卷') && wt.includes('三易备遗') && wt.includes('周易洗心') && wt.includes('神峰通考'), '查五行数出料带四书新证');
  ok(wt.includes('生数 5/5') && wt.includes('生数/成数/方位 5/5'), '查五行数出料带生数/生成数对拍');
  ok(wt.includes('证据档：B'), '查五行数出料维持 B 不夸大升 A');
  const pt = plumBlossomText(ent).text;
  ok(pt.includes('三易备遗') && pt.includes('周易洗心'), '排梅花出料带二书新证');
  ok(pt.includes('先天数 8/8') && pt.includes('四正方位 4/8'), '排梅花出料带先天数/四正方位对拍');
  const gt = ganzhiWuxingText(ent, '').text;
  ok(gt.includes('太上灵宝朝天谢罪大忏') && gt.includes('紫皇炼度玄科'), '查干支五行出料带二书新证');
  ok(gt.includes('五岳/五帝/五色 5/5') && gt.includes('五帝/五行/五色 5/5'), '查干支五行出料带五岳五帝/五帝五行对拍');
  ok(gt.includes('证据档：B'), '查干支五行出料维持 B 不夸大升 A');
  const zt = zhaifaFangweiText(ent, '').text;
  ok(zt.includes('地理辨惑') && zt.includes('九宫配卦 9/9') && zt.includes('九星色彩 9/9'), '查宅方位出料带地理辨惑九宫配卦/九星色彩对拍');
  ok(zt.includes('异说并存不并入'), '查宅方位出料注记三元九运管年异说并存');
  ok(zt.includes('证据档：B'), '查宅方位出料维持 B 不夸大升 A');
}

/* ---------- 9. 未接入 55 部候选不在功能出处（不硬挂引用） ---------- */
{
  const NOT_CITED = [
    // 道藏灯仪/忏仪/符箓/斋醮仪 26 部（三洞神符记、太上洞渊三昧神咒斋忏谢仪第三十五辑复核接入）
    '九天应元雷声普化天尊玉枢宝忏', '圣母孔雀明王尊经启白仪', '地府十王拔度仪',
    '大明玄教立成斋醮仪范', '天枢院都司须知行遣式', '太上三洞神咒', '太上慈悲九幽拔罪忏',
    '太上救苦天尊说拔度血湖宝忏', '太上洞渊北帝天蓬护命消灾神咒妙经',
    '太上洞玄三洞开天风雷禹步制魔神咒经', '太上消灭地狱升陟天堂忏', '太上灵宝上元天官消愆灭罪忏',
    '太上灵宝下元水官消愆灭罪忏', '太上灵宝中元地官消愆灭罪忏', '太上灵宝十方应号天尊忏',
    '太上玉晨郁仪结璘奔日月图', '太上瑶台益算宝籍延年忏', '太上老君玄妙枕中内德神咒经',
    '太上老君说益算神符妙经', '太上虚皇保生神咒经', '太极真人敷灵宝紫戒威仪诸经要诀',
    '太真玉帝四极明科经', '宋中太乙宫碑铭', '宋西太乙宫碑铭',
    '正一法文法箓部仪', '玉清无上灵宝自然北斗本生真经',
    // 易学注疏 17 部
    '周易稗疏', '周易像象述', '周易章句证异', '了斋易说', '周易孔义集说', '周易玩辞困学记',
    '周易浅释', '周易图书质疑', '周易举正', '周易口义',
    '周易文诠', '周易新讲义', '厚斋易学', '东坡易传', '御纂周易述义', '复斋易说', '丙子学易编',
    // 命理/丹道/堪舆/占候 12 部
    '铅汞甲庚至宝集成', '古文龙虎经注疏', '古文龙虎上经注', '三命指迷赋', '珞琭子三命消息赋注',
    '命理正宗', '龙角山记', '四川青羊宫碑铭', '天原发微', '盘天经', '通占大象历星经', '简平仪说',
  ];
  eq(NOT_CITED.length, 55, '未接入候选共 55 部（原 60 部中无上九霄玉清大梵紫微玄都雷霆玉经、周易函书约存、周易传义大全第三十四辑复核补引，三洞神符记、太上洞渊三昧神咒斋忏谢仪第三十五辑复核补引）');
  const srcs = FEATURES.map((f) => f.source || '').join('\n');
  let bad = 0;
  for (const t of NOT_CITED) {
    if (srcs.includes(`《${t}》`) || srcs.includes(`《${t}·`)) { bad += 1; console.error(`  ✗ 未接入候选出现在功能出处：${t}`); }
  }
  eq(bad, 0, '未接入 55 部候选不在任何功能出处（不硬挂引用）');
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('uncited-books-13.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
