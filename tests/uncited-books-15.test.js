/**
 * tests/uncited-books-15.test.js —— 第三十五辑：零引用底本续盘（十）与道藏忏仪/易学注疏/堪舆/星表对拍
 *
 * 本辑按聚焦清单逐条核对剩余 328 部零引用底本中的道藏灯仪/忏仪/符箓/斋醮仪（含金箓斋诸仪、
 * 玉箓资度诸仪、无上黄箓大斋立成仪、太上正一阅箓仪、太上灵宝朝天谢罪大忏等类别中尚未接入者）、
 * 上清符箓/斋仪、北斗/南斗/玄帝/慈明灯仪、易学注疏、堪舆通论、七政推步/乙巳占/开元占经等
 * 占候星表、阴符经注疏候选 78 部（道藏/上清/灯仪/斋醮/符箓 42、易学注疏 16、堪舆 4、
 * 占候星表 8、阴符经注疏 5），不重新全库扫描。接入 3 部、2 个功能共 3 条新引用（均篇名级原文命中）：
 *   查五行数 1 部：乾坤凿度（生数/成数 5/5，方位未列）
 *   查干支五行 2 部：三洞神符记、太上洞渊三昧神咒斋忏谢仪（五方/五帝/五色 5/5）
 * 其余 75 部候选逐类记明未接入原因（见 docs/EVIDENCE-MAP.md / docs/CALIBER-NOTES.md 第三十五辑节）。
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { FEATURES } from '../src/core/features/registry.js';
import { WUXING_SHENGCHENG } from '../src/core/wuxing-dayi/index.js';
import { wuxingDayiText, ganzhiWuxingText } from '../src/core/features/render/extra.js';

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
const clean2 = (s) => clean(s).replace(/[【】□]/g, '');
const ent = { date: { year: 2024, month: 2, day: 10 }, time: { hour: 12 }, gender: 'male' };
const feature = (key) => FEATURES.find((x) => x.key === key);
const srcOf = (key) => feature(key).source || '';

/* ---------- 1. 乾坤凿度：查五行数 生数/成数 5/5（方位未列） ---------- */
{
  const body = clean2(readBook('乾坤凿度'));
  const q = '天本一而立一为数源地配生六成天地之数合而成水性天三地八木天七地二火天五地十土天九地四金';
  ok(body.includes(q), '乾坤凿度：生天数「天本一而立……天九地四【金】」原文在库（底本【】夹注照录）');
  const rows = [
    ['水', 1, 6, '合而成水性'],
    ['木', 3, 8, '天三地八木'],
    ['火', 2, 7, '天七地二火'],
    ['土', 5, 10, '天五地十土'],
    ['金', 4, 9, '天九地四金'],
  ];
  let n = 0;
  for (const [wx, s, c, qq] of rows) {
    const v = WUXING_SHENGCHENG[wx];
    if (q.includes(qq) && v.生数 === s && v.成数 === c) n += 1;
  }
  eq(n, 5, '乾坤凿度：生数/成数 5/5（水一六、木三八、火二七、土五十、金四九）');
  ok(q.includes('天七地二火') && q.includes('天九地四金'), '乾坤凿度：底本火作「天七地二」、金作「天九地四」，成数在前照录');
  ok(!/[北南东西]/.test(q), '乾坤凿度：方位未列（如实记，不补方位）');
  ok(srcOf('wuxing-dayi').includes('《乾坤凿度·生天数》'), '查五行数注册表出处含《乾坤凿度·生天数》');
  const wt = wuxingDayiText(ent, '').text;
  ok(wt.includes('乾坤凿度') && wt.includes('生数/成数 5/5'), '查五行数出料带《乾坤凿度》生数/成数 5/5 对拍');
  ok(wt.includes('方位未列'), '查五行数出料注明《乾坤凿度》方位未列');
  ok(wt.includes('证据档：B'), '查五行数出料维持 B 不夸大升 A');
}

/* ---------- 2. 三洞神符记：查干支五行 五方/五帝/五色 5/5 ---------- */
{
  const body = clean2(readBook('三洞神符记'));
  const rows = [
    ['东方', '青帝', '青', '东方苍精飞云玉篇', '青帝护魂无形影'],
    ['南方', '赤帝', '赤', '南方赤字玄精凝章玉篇', '赤帝养气通营卫'],
    ['西方', '白帝', '白', '西方流精神英玉篇', '白帝侍魄营固守'],
    ['北方', '黑帝', '黑', '北方紫册玄冥玉篇', '黑帝通血流脉津'],
    ['中央', '黄帝', '黄', '中央飞英总云玉篇', '黄帝中主招回黄'],
  ];
  let n = 0;
  for (const [fang, di, color, section, verse] of rows) {
    if (body.includes(section) && body.includes(verse) && body.includes(fang) && body.includes(di) && body.includes(color + '帝')) n += 1;
  }
  eq(n, 5, '三洞神符记：太上敷落五篇五方/五帝/五色 5/5（东青帝/南赤帝/西白帝/北黑帝/中黄帝）');
  ok(body.includes('太上敷落五篇'), '三洞神符记：「太上敷落五篇」篇名原文在库');
  ok(body.includes('青帝护魂') && body.includes('赤帝养气') && body.includes('白帝侍魄') && body.includes('黑帝通血') && body.includes('黄帝中主'), '三洞神符记：五帝护魂/养气/侍魄/通血/中主原文在库');
  ok(srcOf('ganzhi-wuxing').includes('《三洞神符记·太上敷落五篇》'), '查干支五行注册表出处含《三洞神符记·太上敷落五篇》');
  const gt = ganzhiWuxingText(ent, '').text;
  ok(gt.includes('三洞神符记') && gt.includes('五方/五帝/五色 5/5'), '查干支五行出料带《三洞神符记》五方/五帝/五色 5/5 对拍');
}

/* ---------- 3. 太上洞渊三昧神咒斋忏谢仪：查干支五行 五方/五帝/五色 5/5 ---------- */
{
  const body = clean2(readBook('太上洞渊三昧神咒斋忏谢仪'));
  const rows = [
    ['东方', '青帝', '青', '东方九炁青天', '青帝九气玉门神仙'],
    ['南方', '赤帝', '赤', '南方三气丹天', '玄和天赤帝'],
    ['西方', '白帝', '白', '西方七气素天', '白帝高仙'],
    ['北方', '黑帝', '黑', '北方五气玄天', '黑帝皇老'],
    ['中央', '黄帝', '黄', '中央戊己神', '黄帝统四维'],
  ];
  let n = 0;
  for (const [fang, di, color, sky, verse] of rows) {
    if (body.includes(sky) && body.includes(verse) && body.includes(fang) && body.includes(di) && body.includes(color + '帝')) n += 1;
  }
  eq(n, 5, '太上洞渊三昧神咒斋忏谢仪：五方/五帝/五色 5/5（东青帝/南赤帝/西白帝/北黑帝/中央戊己黄帝）');
  ok(body.includes('中央戊己神') && body.includes('黄帝统四维'), '太上洞渊三昧神咒斋忏谢仪：中央戊己神黄帝统四维原文在库（见忏方次颂）');
  ok(body.includes('黄老黄帝'), '太上洞渊三昧神咒斋忏谢仪：底本下方忏「黄老黄帝」照录');
  ok(body.includes('忏方'), '太上洞渊三昧神咒斋忏谢仪：「忏方」篇名原文在库');
  ok(srcOf('ganzhi-wuxing').includes('《太上洞渊三昧神咒斋忏谢仪·忏方》'), '查干支五行注册表出处含《太上洞渊三昧神咒斋忏谢仪·忏方》');
  const gt = ganzhiWuxingText(ent, '').text;
  ok(gt.includes('太上洞渊三昧神咒斋忏谢仪') && gt.includes('五方/五帝/五色 5/5'), '查干支五行出料带《太上洞渊三昧神咒斋忏谢仪》五方/五帝/五色 5/5 对拍');
  ok(gt.includes('中央戊己神') && gt.includes('黄帝统四维'), '查干支五行出料带中央戊己神黄帝统四维');
  ok(!srcOf('jiaozhai').includes('太上洞渊三昧神咒斋忏谢仪'), '太上洞渊三昧神咒斋忏谢仪：无五方色数表，不并入查醮宅五方');
  ok(gt.includes('证据档：B'), '查干支五行出料维持 B 不夸大升 A');
}

/* ---------- 4. 未接入 75 部候选不在功能出处（不硬挂引用） ---------- */
{
  const NOT_CITED = [
    // 道藏灯仪/忏仪/符箓/斋醮仪/上清 42 部
    '万灵灯仪', '三官灯仪', '九天三茅司命仙灯仪', '五显灵观大帝灯仪', '玉皇十七慈光灯仪',
    '黄箓九阳梵炁灯仪', '黄箓五苦轮灯仪', '黄箓破狱灯仪', '黄箓救苦十念仪', '黄箓救苦十斋转经仪',
    '黄箓斋十天尊仪', '北斗七元星灯仪', '北斗本命延寿灯仪', '南斗延寿灯仪', '玄帝灯仪',
    '慈明瑞象灯仪', '太上救苦天尊说拔度血湖宝忏', '清微斋法', '太上玉晨郁仪结璘奔日月图',
    '太上三洞神咒', '上清天宝斋初夜仪', '上清洞玄明灯上经', '上清洞真元经五籍符',
    '上清琼宫灵飞六甲左右上符', '上清琼宫灵飞六甲箓', '上清辖落七元符', '金箓斋启坛仪',
    '金箓解坛仪', '金箓大斋宿启仪', '金箓设醮仪', '金箓十回度人早朝转经仪',
    '金箓十回度人午朝转经仪', '金箓十回度人晚朝转经仪', '玉箓资度宿启仪', '玉箓资度设醮仪',
    '玉箓大斋三日九朝仪', '玉箓生神资度转经仪', '无上黄箓大斋立成仪', '东岳大生宝忏',
    '黄箓五老悼亡仪', '正一法文法箓部仪', '正一法文经护国醮海品',
    // 易学注疏 16 部
    '周易本义', '周易正义', '周易集解', '周易注', '周易注疏', '周易略例', '伊川易传',
    '周易尚氏学', '周易稗疏', '周易孔义集说', '周易述', '仲氏易', '像象管见', '周易筮述',
    '周易传注', '古周易',
    // 堪舆通论 4 部
    '人子须知', '发微论', '儒门崇理折衷堪舆完孝录', '本地姜地理峦头诀',
    // 占候星表 8 部
    '七政推步', '乙巳占', '开元占经', '通占大象历星经', '盘天经', '天原发微', '皇极经世书', '简平仪说',
    // 阴符经注疏 5 部
    '黄帝阴符经集解（宋袁淑真）', '黄帝阴符经注（金刘处玄）',
    '黄帝阴符经批注（宋任照一）', '黄帝阴符经注夹颂解注', '黄帝阴符经颂',
  ];
  eq(NOT_CITED.length, 75, '未接入候选共 75 部（78 部候选 - 3 部接入）');
  const srcs = FEATURES.map((f) => f.source || '').join('\n');
  let bad = 0;
  for (const t of NOT_CITED) {
    if (srcs.includes(`《${t}》`) || srcs.includes(`《${t}·`)) { bad += 1; console.error(`  ✗ 未接入候选出现在功能出处：${t}`); }
  }
  eq(bad, 0, '未接入 75 部候选不在任何功能出处（不硬挂引用）');
}

/* ---------- 5. 三书已入功能出处 ---------- */
{
  ok(srcOf('wuxing-dayi').includes('《乾坤凿度·生天数》'), '接入三书之一：乾坤凿度入查五行数出处');
  ok(srcOf('ganzhi-wuxing').includes('《三洞神符记·太上敷落五篇》'), '接入三书之二：三洞神符记入查干支五行出处');
  ok(srcOf('ganzhi-wuxing').includes('《太上洞渊三昧神咒斋忏谢仪·忏方》'), '接入三书之三：太上洞渊三昧神咒斋忏谢仪入查干支五行出处');
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('uncited-books-15.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
