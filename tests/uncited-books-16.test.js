/**
 * tests/uncited-books-16.test.js —— 第三十六辑：零引用底本续盘（十一）与道藏醮仪/易学注疏/堪舆/星表/阴符对拍
 *
 * 本辑按聚焦清单逐条核对剩余 325 部零引用底本中的道藏灯仪/忏仪/符箓/斋醮仪、上清符箓/斋仪、
 * 易学注疏、堪舆通论、七政推步/乙巳占/开元占经等占候星表、阴符经注疏候选 78 部
 * （道藏/上清/斋醮/符箓 44、易学注疏 16、堪舆通论 4、占候星表 8、阴符经注疏 6），不重新全库扫描。
 * 接入 3 部、2 个功能共 3 条新引用（均篇名级原文命中）：
 *   看星命 2 部：金箓设醮仪、伏魔经坛谢恩醮仪（五星都咒：五星五行 5/5，无五方配属）
 *   查八宫卦 1 部：古周易（八纯卦自一世至五世而次之以游魂归魂，八宫世次生成规则参证）
 * 其余 75 部候选逐类记明未接入原因（见 docs/EVIDENCE-MAP.md / docs/CALIBER-NOTES.md 第三十六辑节）。
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { FEATURES } from '../src/core/features/registry.js';
import { qizhengText, jingfangText } from '../src/core/features/render/extra.js';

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

/* ---------- 1. 金箓设醮仪：看星命 五星五行 5/5 ---------- */
{
  const body = clean2(readBook('金箓设醮仪'));
  const q = '五星列照焕明五方水星却灾木德致昌荧惑消祸太白辟兵镇星四据家国利亨';
  ok(body.includes(q), '金箓设醮仪：五星都咒「五星列照，焕明五方……镇星四据，家国利亨」原文在库');
  const rows = [
    ['水', '水星却灾'],
    ['木', '木德致昌'],
    ['火', '荧惑消祸'],
    ['金', '太白辟兵'],
    ['土', '镇星四据'],
  ];
  eq(rows.filter(([, x]) => q.includes(x)).length, 5, '金箓设醮仪：五星五行 5/5（水星/木德/荧惑/太白/镇星）');
  ok(srcOf('qizheng').includes('《金箓设醮仪·请宣神咒》'), '看星命注册表出处含《金箓设醮仪·请宣神咒》');
  const qt = qizhengText(ent, '').text;
  ok(qt.includes('金箓设醮仪') && qt.includes('五星五行 5/5'), '看星命出料带《金箓设醮仪》五星五行 5/5 对拍');
  ok(qt.includes('无五方配属'), '看星命出料注明《金箓设醮仪》无五方配属');
  ok(!srcOf('ganzhi-wuxing').includes('金箓设醮仪'), '金箓设醮仪：五方五老非五方五帝全表，不并入查干支五行');
  ok(qt.includes('证据档：B'), '看星命出料维持 B 不夸大升 A');
}

/* ---------- 2. 伏魔经坛谢恩醮仪：看星命 五星五行 5/5 ---------- */
{
  const body = clean2(readBook('伏魔经坛谢恩醮仪'));
  const q = '五星烈照焕明五方水星却灾木德致昌荧惑消祸太白辟兵镇星四据家国利亨';
  ok(body.includes(q), '伏魔经坛谢恩醮仪：五星都咒「五星烈照，焕明五方……镇星四据，家国利亨」原文在库（底本「烈」为「列」之讹照录）');
  const rows = [
    ['水', '水星却灾'],
    ['木', '木德致昌'],
    ['火', '荧惑消祸'],
    ['金', '太白辟兵'],
    ['土', '镇星四据'],
  ];
  eq(rows.filter(([, x]) => q.includes(x)).length, 5, '伏魔经坛谢恩醮仪：五星五行 5/5（水星/木德/荧惑/太白/镇星）');
  ok(srcOf('qizheng').includes('《伏魔经坛谢恩醮仪·各礼师存念如法》'), '看星命注册表出处含《伏魔经坛谢恩醮仪·各礼师存念如法》');
  const qt = qizhengText(ent, '').text;
  ok(qt.includes('伏魔经坛谢恩醮仪') && qt.includes('五星五行 5/5'), '看星命出料带《伏魔经坛谢恩醮仪》五星五行 5/5 对拍');
  ok(qt.includes('烈照'), '看星命出料照录底本「烈照」异文');
  ok(!srcOf('ganzhi-wuxing').includes('伏魔经坛谢恩醮仪'), '伏魔经坛谢恩醮仪：无五方五帝全表，不并入查干支五行');
  ok(qt.includes('证据档：B'), '看星命出料维持 B 不夸大升 A');
}

/* ---------- 3. 古周易：查八宫卦 八宫世次生成规则参证 ---------- */
{
  const body = clean2(readBook('古周易'));
  const q = '八纯卦自一世至五世而次之以游魂归魂者也';
  ok(body.includes(q), '古周易：「八纯卦自一世至五世而次之以游魂归魂者也」原文在库');
  ok(srcOf('jingfang-bagong').includes('《古周易》'), '查八宫卦注册表出处含《古周易》');
  const jt = jingfangText(ent, '').text;
  ok(jt.includes('古周易') && jt.includes('八宫世次生成规则参证'), '查八宫卦出料带《古周易》八宫世次生成规则参证');
  ok(jt.includes('原书述刘牧说'), '查八宫卦出料注明《古周易》原书述刘牧说');
  ok(!srcOf('plum-blossom').includes('《古周易》'), '古周易：先天图说属驳论，不并入排梅花');
  ok(!srcOf('six-lines').includes('《古周易》'), '古周易：无纳甲全表，不并入排六爻');
  ok(jt.includes('证据档：B'), '查八宫卦出料维持 B 不夸大升 A');
}

/* ---------- 4. 未接入 75 部候选不在功能出处（不硬挂引用） ---------- */
{
  const NOT_CITED = [
    // 道藏/上清/斋醮/符箓 42 部
    '太上泰清拔罪升天宝忏', '太上玉清谢罪登真宝忏', '慈尊升度宝忏', '青玄救苦宝忏',
    '高上玉皇满愿宝忏', '雷霆玉枢宥罪法忏', '真武灵应护世消灾灭罪宝忏',
    '玉箓资度早朝仪', '玉箓资度午朝仪', '玉箓资度晚朝仪', '玉箓资度解坛仪',
    '玉箓生神资度开收仪', '玉箓济幽判斛仪', '玉箓大斋三日九朝仪',
    '金箓十回度人早朝转经仪', '金箓十回度人午朝转经仪', '金箓十回度人晚朝转经仪',
    '金箓早朝仪', '金箓午朝仪', '金箓晚朝仪',
    '金箓祈祷早朝仪', '金箓祈祷午朝仪', '金箓祈祷晚朝仪',
    '金箓上寿三献仪', '金箓大斋启盟仪', '金箓大斋补职说戒仪', '金箓放生仪',
    '金箓斋三洞赞咏仪', '正一指教斋仪', '正一指教斋清旦行道仪', '洞玄灵宝自然斋仪',
    '洞玄灵宝玉箓简文三元威仪自然真经', '太上洞渊三昧神咒斋清旦行道仪',
    '太清道德显化仪', '太上金书玉谍宝章仪', '玄门报孝追荐仪', '诸师圣诞冲举酌献仪',
    '玉清上宫科太真文', '太上洞真经洞章符', '白羽黑翩灵飞玉符', '洞真太极北帝紫微神咒妙经',
    '斋戒箓',
    // 易学注疏 15 部
    '周易玩辞', '吴园周易解', '周易参义', '周易易简说', '周易象旨决录',
    '周易象辞', '周易辑闻', '周易辨录', '周易辩录', '儿易内仪以',
    '周易本义', '周易正义', '周易集解', '周易尚氏学', '周易孔义集说',
    // 堪舆通论 4 部
    '人子须知', '发微论', '儒门崇理折衷堪舆完孝录', '本地姜地理峦头诀',
    // 占候星表 8 部
    '七政推步', '乙巳占', '开元占经', '通占大象历星经', '盘天经', '天原发微', '皇极经世书', '简平仪说',
    // 阴符经注疏 6 部
    '黄帝阴符经', '黄帝阴符经解', '阴符经解', '阴符经考异',
    '黄帝阴符经注（金侯善渊）', '黄帝阴符经集解',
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
  ok(srcOf('qizheng').includes('《金箓设醮仪·请宣神咒》'), '接入三书之一：金箓设醮仪入看星命出处');
  ok(srcOf('qizheng').includes('《伏魔经坛谢恩醮仪·各礼师存念如法》'), '接入三书之二：伏魔经坛谢恩醮仪入看星命出处');
  ok(srcOf('jingfang-bagong').includes('《古周易》'), '接入三书之三：古周易入查八宫卦出处');
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('uncited-books-16.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
