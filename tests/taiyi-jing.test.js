/**
 * tests/taiyi-jing.test.js —— 太乙九宫行宫原文对拍与宫位校正（第二十三辑）
 *
 * 原书《太乙金镜式经·积太乙所在法》：积年以周纪 360、元法 72、小周 24 取余，三约取宫数，
 * 命起一宫顺行八宫不游中五；锚点「开元十二年甲子岁积一百九十三万七千二百八十一算」。
 * 本轮校正：24 年小周 8 宫、每宫 3 年，余 1–24（0 作 24）按第 1–3 年一宫、第 4–6 年二宫……
 *   · 原书日计算例：梁天监三年甲申岁六月八日积日 707501061 → 余 261/45/21 → 太乙在八宫；
 *     261/60 得 4 余 21 → 入第五纪。
 *   · 《太乙秘书·定主客胜负阳局七十二局》阳局 72 局太乙宫位循环（在库节录 67 局）逐局对拍全符。
 *   · 底本「推上元积年」另见「开元十五年甲子…四万八百一算」异文，不取，仍以开元十二年甲子 1937281 为锚。
 */

import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  TAIYI_ANCHOR_YEAR, TAIYI_ANCHOR_JINIAN, TAIYI_PALACES,
  taiyiJinianOfYear, taiyiPalaceOfJinian, taiyiPalaceOfYear,
} from '../src/core/taiyi-jing/index.js';
import { taiyiJingText } from '../src/core/features/render/extra.js';
import { FEATURES } from '../src/core/features/registry.js';

let pass = 0, fail = 0;
function eq(actual, expected, label) {
  const a = typeof actual === 'object' ? JSON.stringify(actual) : actual;
  const e = typeof expected === 'object' ? JSON.stringify(expected) : expected;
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
  const body = i < 0 ? raw : raw.slice(raw.indexOf('\n', i + 1) + 1);
  return { body, flat: raw.replace(/\s+/g, '') };
};

/* ---------- 0. 锚点与基本算例 ---------- */
{
  eq([TAIYI_ANCHOR_YEAR, TAIYI_ANCHOR_JINIAN], [724, 1937281], '开元十二年甲子锚点 724 / 1937281');
  eq(taiyiJinianOfYear(724), 1937281, '724 年积年 = 1937281');
  eq(taiyiJinianOfYear(2005), 1938562, '2005 年积年 = 1938562（逐年加一算）');
  eq(taiyiPalaceOfYear(724), { jinian: 1937281, palace: 1, yearsIn: 1, residue: 1 }, '724 甲子：太乙在一宫、入宫第 1 年');
  eq(taiyiPalaceOfYear(2005), { jinian: 1938562, palace: 4, yearsIn: 1, residue: 10 }, '2005 乙酉：太乙在四宫、入宫第 1 年');
  eq(TAIYI_PALACES, [1, 2, 3, 4, 6, 7, 8, 9], '行八宫不游中五');
}

/* ---------- 1. 原书日计算例：梁天监三年甲申岁六月八日 → 八宫 ---------- */
{
  const { body } = readBook('太乙金镜式经');
  ok(body.includes('一百九十三万七千二百八十一'), '太乙金镜式经：开元十二年甲子积年 1937281 原文在库');
  ok(body.includes('四万八百一'), '太乙金镜式经：底本另见「开元十五年甲子…四万八百一（筭）」异文（照录不改）');
  ok(body.includes('今日太乙在八宫'), '太乙金镜式经：梁天监三年甲申岁「今日太乙在八宫」原文在库');
  ok(body.includes('七亿七百五十万一千六十一日'), '太乙金镜式经：梁天监三年六月八日积日 707501061 原文在库');
  ok(body.includes('积太乙所在法'), '太乙金镜式经：积太乙所在法篇名在库');
  const day = 707501061;
  eq([day % 360, (day % 360) % 72, ((day % 360) % 72) % 24], [261, 45, 21], '梁算例：707501061 → 余 261 → 45 → 21');
  eq([Math.floor((day % 360) / 60), (day % 360) % 60], [4, 21], '梁算例：261/60 得 4 余 21 → 入第五纪');
  eq(taiyiPalaceOfJinian(day), { jinian: day, palace: 8, yearsIn: 3, residue: 21 }, '梁算例：太乙在八宫（与原文相符；旧实现误作九宫）');
  eq(taiyiPalaceOfJinian(1937280), { jinian: 1937280, palace: 9, yearsIn: 3, residue: 0 }, '小周余 0 作 24：太乙在九宫（旧实现误作一宫）');
}

/* ---------- 2. 《太乙秘书·定主客胜负阳局七十二局》逐局对拍 ---------- */
{
  const { body, flat } = readBook('太乙秘书');
  ok(flat.includes('定主客胜负阳局七十二局'), '太乙秘书：定主客胜负阳局七十二局篇名在库');
  const CN = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
  function cnNum(s) {
    if (s === '十') return 10;
    if (s.includes('十')) { const [a, b] = s.split('十'); return (a ? CN[a] : 1) * 10 + (b ? CN[b] : 0); }
    return CN[s];
  }
  const rows = [];
  let cur = null;
  for (const line of body.split('\n')) {
    const m = line.match(/●\s*第([一二三四五六七八九十]+)局\s*(.*)/);
    if (m) { cur = { num: cnNum(m[1]), years: m[2], palace: null }; continue; }
    const p = line.match(/太乙在([一二三四五六七八九])宫/);
    if (p && cur) { cur.palace = CN[p[1]]; rows.push(cur); cur = null; }
  }
  eq(rows.length, 67, '太乙秘书节录本可读阳局 67 局（缺第六十局标题，至第六十八局）');
  eq(rows.some((r) => r.num === 60), false, '太乙秘书节录本第六十局标题缺（照录不补）');
  eq(rows.filter((r) => r.palace !== TAIYI_PALACES[Math.floor(((r.num - 1) % 24) / 3)]).length, 0, '太乙秘书阳局 67 局太乙宫位与 24 年小周循环逐局全符');
  const row49 = rows.find((r) => r.num === 49);
  ok(row49 && row49.years.includes('甲子') && row49.palace === 1, '太乙秘书局 49 含甲子、太乙在一宫（724 甲子积年 mod 72 = 49）');
  const row34 = rows.find((r) => r.num === 34);
  ok(row34 && row34.years.includes('乙酉') && row34.palace === 4, '太乙秘书局 34 含乙酉、太乙在四宫（2005 乙酉积年 mod 72 = 34）');
  eq([taiyiJinianOfYear(724) % 72, taiyiJinianOfYear(2005) % 72], [49, 34], '724 / 2005 积年 mod 72 = 局 49 / 局 34');
  eq(taiyiPalaceOfYear(724).palace, row49.palace, '724 甲子与太乙秘书局 49 宫位相符');
  eq(taiyiPalaceOfYear(2005).palace, row34.palace, '2005 乙酉与太乙秘书局 34 宫位相符');
}

/* ---------- 3. 出处、出料与证据档 ---------- */
{
  const f = FEATURES.find((x) => x.key === 'taiyi-jing');
  ok(f && f.source.includes('《太乙金镜式经·积太乙所在法》'), '查太乙宫注册表出处含《太乙金镜式经·积太乙所在法》');
  ok(f && f.source.includes('《太乙秘书·定主客胜负阳局七十二局》'), '查太乙宫注册表出处含《太乙秘书·定主客胜负阳局七十二局》');
  const out = taiyiJingText({ date: { year: 2005, month: 6, day: 9 }, time: { hour: 0 } }).text;
  ok(out.includes('积太乙所在法') && out.includes('2005 年｜上元积年 1938562'), '查太乙宫出料带积年与篇名');
  ok(out.includes('太乙所在：第 4 宫｜入宫第 1 年（3 年一宫；小周余 10）'), '查太乙宫出料带宫位/入宫第几年/小周余');
  ok(out.includes('707501061') && out.includes('第 8 宫') && out.includes('今日太乙在八宫'), '查太乙宫出料带梁天监三年算例（八宫）');
  ok(out.includes('太乙秘书') && out.includes('阳局第 34 局'), '查太乙宫出料带太乙秘书阳局 72 局对拍与本年局号');
  ok(out.includes('四万八百一算') && out.includes('不取前句'), '查太乙宫出料注记底本积年异文');
  ok(out.includes('证据档：A（规则/锚点/算例原文直证'), '查太乙宫出料证据档 A');
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('taiyi-jing.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
