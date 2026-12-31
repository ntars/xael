/**
 * tests/geomancy.test.js —— 八宅 / 飞星 文献口径校验（Node 直跑，零依赖断言）
 *
 * 八宅部分：用《钦定协纪辨方书·卷二·大游年变卦》的翻卦法逐步复算大游年八星，
 * 与 src/core/geomancy/eight-mansions.js 的 YOU 表逐卦逐星比对；同时校验八星各占一宫（无重复）。
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { YOU, eightMansionsChart, lifeGua, lifeGuaSanYuan, DAYOU_NIAN_GE, XING_LUCK, GONG } from '../src/core/geomancy/eight-mansions.js';
import { flyingStarsChart } from '../src/core/geomancy/flying-stars.js';
import { YOUSTAR_LUCK, houseGuaOf } from '../src/core/fengshui/index.js';

let pass = 0, fail = 0;
function eq(actual, expected, label) {
  const a = typeof actual === 'object' ? JSON.stringify(actual) : actual;
  const e = typeof expected === 'object' ? JSON.stringify(expected) : expected;
  if (a === e) { pass += 1; } else { fail += 1; console.error(`✗ ${label}: 期望 ${e}，实际 ${a}`); }
}
function ok(cond, label) { if (cond) pass += 1; else { fail += 1; console.error(`✗ ${label}`); } }
const norm = (x) => x.replace('兌', '兑').replace('離', '离');

// --- 三爻表示（自下而上：初、二、三）---
const TRIGRAM = {
  乾: [1, 1, 1], 兑: [1, 1, 0], 离: [1, 0, 1], 震: [1, 0, 0],
  巽: [0, 1, 1], 坎: [0, 1, 0], 艮: [0, 0, 1], 坤: [0, 0, 0],
};
const NAME_OF = Object.fromEntries(Object.entries(TRIGRAM).map(([k, v]) => [v.join(''), k]));
const GONG_NUM = { 坎: 1, 坤: 2, 震: 3, 巽: 4, 乾: 6, 兑: 7, 艮: 8, 离: 9 };
// 翻卦次序：上爻、中爻、下爻、中爻、上爻、中爻、下爻、中爻
const FLIP = [2, 1, 0, 1, 2, 1, 0, 1];
const STAR_ORDER = ['生气', '五鬼', '延年', '六煞', '祸害', '天医', '绝命', '伏位'];

function flipTable(gua) {
  const t = [...TRIGRAM[gua]];
  const out = {};
  FLIP.forEach((bit, i) => {
    t[bit] = 1 - t[bit];
    out[STAR_ORDER[i]] = GONG_NUM[NAME_OF[t.join('')]];
  });
  return out;
}

for (const gua of Object.keys(YOU)) {
  eq(YOU[gua], flipTable(gua), `${gua} 卦大游年与《协纪辨方书》翻卦法逐星相符`);
  const gongs = Object.values(YOU[gua]).sort((a, b) => a - b).join(',');
  const want = Object.values(GONG_NUM).filter((n) => n !== 5).sort((a, b) => a - b).join(',');
  eq(gongs, want, `${gua} 卦八星各占一宫不重复`);
}

// --- 命卦（后两位叠加法 + 男寄艮女寄坤）---
eq(lifeGua(1985, '男').卦, '兑', '1985 男命卦兑');
eq(lifeGua(1985, '女').卦, '艮', '1985 女命卦艮');
eq(lifeGua(1900, '男').卦, '坎', '1900 男命卦坎');
eq(lifeGua(2000, '女').卦, '巽', '2000 女命卦巽（后两位 0 → 4，坎离震巽为东四命）');

// --- 排盘结构 ---
const c = eightMansionsChart(1985, '男');
eq(c.命卦, '兑', '卦宅 1985 男命卦');
eq(c.八方.length, 8, '八方共八条');
eq(c.八方.find((x) => x.星 === '伏位').卦, '兑', '兑宅伏位在兑');
eq(c.八方.find((x) => x.星 === '生气').卦, '乾', '兑宅生气在乾（乾兑互变上爻）');

// --- 命卦·三元九宫法：《阳宅十书·論福元第二》三元甲子福德宮定局（180 年表逐条对拍） ---
{
  const t = lifeGuaSanYuan;
  eq(t(1864, '男').命卦数, 1, '三元九宫：上元甲子男起坎一');
  eq(t(1864, '男').元, '上元', '三元九宫：1864 属上元');
  eq(t(1924, '男').命卦数, 4, '三元九宫：中元甲子男起巽四');
  eq(t(1924, '男').元, '中元', '三元九宫：1924 属中元');
  eq(t(1984, '男').命卦数, 7, '三元九宫：下元甲子男起兑七');
  eq(t(1984, '男').元, '下元', '三元九宫：1984 属下元');
  eq(t(1864, '女').命卦数, 8, '三元九宫：上元甲子女中五寄艮八（《阳宅十书》「女中五則寄艮宮」）');
  eq(t(1864, '女').卦, '艮', '三元九宫：上元甲子女寄艮卦');
  eq(t(1864, '女').说明.includes('女中五則寄艮宮'), true, '三元九宫：中五寄宫说明引《阳宅十书》原文');
  eq(t(1869, '男').命卦数, 2, '三元九宫：己巳年男中五寄坤二（《阳宅十书》「男中五則寄坤宮」）');
  eq(t(1869, '男').卦, '坤', '三元九宫：己巳年男寄坤卦');
  eq(t(1924, '女').命卦数, 2, '三元九宫：中元甲子女起坤二');
  eq(t(1984, '女').命卦数, 8, '三元九宫：下元甲子女起艮八');
  eq(t(1985, '男').命卦数, 6, '三元九宫：下元甲子次年男逆行一步至乾六');
}

/* ---------- 命卦两派差异量化（默认后两位捷法 vs 三元九宫 180 年表） ---------- */
{
  let total = 0, diff = 0;
  for (let y = 1864; y < 2044; y++) {
    for (const g of ['男', '女']) {
      total += 1;
      if (lifeGua(y, g).命卦数 !== lifeGuaSanYuan(y, g).命卦数) diff += 1;
    }
  }
  eq(total, 360, '命卦两派对拍样本 360（1864–2043 × 男女）');
  eq(diff, 300, '命卦默认后两位捷法 vs 三元九宫 180 年表：360 样本差 300（同 60）');
  const c1984 = eightMansionsChart(1984, '男');
  ok(c1984.命卦 === '艮' && c1984.三元命卦 && c1984.三元命卦.卦 === '兑', '1984 男命卦两说并列：默认艮、三元九宫兑');
  ok(c1984.口径.includes('另附三元九宫法') && c1984.口径.includes('两派不同源'), '查命卦口径明标两法并存不合并');
}

/* ---------- 《阳宅十书》逐条对拍（第五辑入藏，2026-12-31） ---------- */
const yzssFile = readdirSync(fileURLToPath(new URL('../refs-texts', import.meta.url))).find((f) => f.startsWith('《阳宅十书》-'));
const yzssRaw = yzssFile ? readFileSync(join(fileURLToPath(new URL('../refs-texts', import.meta.url)), yzssFile), 'utf8') : '';
const yzssFlat = yzssRaw.replace(/\s+/g, '');
ok(yzssFile && yzssRaw.length > 10000, '《阳宅十书》底本在库（十篇全文）');

// 1) 三元甲子福德宮定局 180 年表：上中下三元各 60 年，逐条与 lifeGuaSanYuan 对拍
{
  const seg = yzssRaw.slice(yzssRaw.indexOf('### 三元甲子福德宮定局'), yzssRaw.indexOf('### 東四位宅圖說'));
  const clean = seg.replace(/己末/g, '己未'); // 底本讹字「己末」即「己未」，仅解析用，不改底本
  const marks = [];
  const mre = /(弘治十七年以後為上元|嘉靖四十三年以後為中元|萬曆五十二年以後為下元)/g;
  let mm; while ((mm = mre.exec(clean))) marks.push(mm.index);
  const pat = /([甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥])男(中寄坤|中寄艮|[坎坤震巽乾兌兑艮離离])女(中寄坤|中寄艮|[坎坤震巽乾兌兑艮離离])/g;
  const GONG_NUM = Object.fromEntries(Object.entries(GONG).map(([n, g]) => [g.卦, Number(n)]));
  const norm = (x) => x.replace('兌', '兑').replace('離', '离');
  const BASE = [1864, 1924, 1984];
  let total = 0, diff = 0;
  for (let ci = 0; ci < marks.length; ci++) {
    const part = clean.slice(marks[ci], ci + 1 < marks.length ? marks[ci + 1] : clean.length);
    const rows = []; let r; pat.lastIndex = 0;
    while ((r = pat.exec(part))) rows.push({ gz: r[1], male: r[2], female: r[3] });
    eq(rows.length, 60, `阳宅十书三元表第${ci + 1}元 60 年齐全`);
    rows.forEach((row, idx) => {
      const y = BASE[ci] + idx;
      const expM = row.male === '中寄坤' ? 2 : GONG_NUM[norm(row.male)];
      const expF = row.female === '中寄艮' ? 8 : GONG_NUM[norm(row.female)];
      if (lifeGuaSanYuan(y, '男').命卦数 !== expM || lifeGuaSanYuan(y, '女').命卦数 !== expF) diff += 1;
      total += 1;
    });
  }
  eq(total, 180, '阳宅十书三元甲子福德宮定局 180 年逐条解析齐全');
  eq(diff, 0, '三元九宫法 lifeGuaSanYuan 与《阳宅十书·論福元第二》180 年表逐条对拍全符（含中五男寄坤女寄艮）');
}

// 2) 大游年歌 8 句逐门顺布 → YOU 表 56 格全符；吉星三/凶星五星名五行相符
{
  const seg = yzssRaw.slice(yzssRaw.indexOf('### 論大遊年第三'), yzssRaw.indexOf('### 吉星三'));
  const lines = seg.split('\n').map((x) => x.trim()).filter((x) => /^[乾坎艮震巽離坤兌][六天五禍絕延生]{7}$/.test(x));
  eq(lines.length, 8, '《阳宅十书·論大遊年第三》大游年歌八句齐全');
  const GONG_OF = Object.fromEntries(Object.entries(GONG).map(([k, v]) => [v.卦, Number(k)]));
  const RING = ['坎', '艮', '震', '巽', '离', '坤', '兑', '乾'];
  const LETTER = { 六: '六煞', 天: '天医', 五: '五鬼', 禍: '祸害', 絕: '绝命', 延: '延年', 生: '生气' };
  let diff = 0, cells = 0;
  for (const line of lines) {
    const gua = norm(line[0]);
    const seq = line.slice(1);
    eq(seq, DAYOU_NIAN_GE[gua], `大游年歌 ${gua} 与库内 DAYOU_NIAN_GE 同文`);
    const start = RING.indexOf(gua);
    const got = {};
    [...seq].forEach((ch, i) => { got[LETTER[ch]] = RING[(start + 1 + i) % 8]; });
    for (const [star, pos] of Object.entries(got)) { cells += 1; if (YOU[gua][star] !== GONG_OF[pos]) diff += 1; }
  }
  eq(cells, 56, '大游年歌逐门顺布 8×7 = 56 格');
  eq(diff, 0, '《阳宅十书·論大遊年第三》大游年歌 56 格与翻卦法 YOU 表全符');
  const starLines = [
    ['生氣星貪狼星也一木', '生气/贪狼/木'], ['延年星武曲星也一金', '延年/武曲/金'], ['天乙星巨門星也一土', '天医/巨门/土'],
    ['禍害星祿存星也二土', '祸害/禄存/土'], ['六煞星文曲星也一水', '六煞/文曲/水'], ['五鬼星廉貞星也一火', '五鬼/廉贞/火'], ['絕命星破軍星也二金', '绝命/破军/金'],
  ];
  for (const [q, label] of starLines) ok(yzssFlat.includes(q), `阳宅十书吉星三/凶星五载 ${label}`);
  ok(yzssFlat.includes('輔弼者'), '阳宅十书凶星五载辅弼');
  const luck = { 生气: ['贪狼', '木'], 延年: ['武曲', '金'], 天医: ['巨门', '土'], 祸害: ['禄存', '土'], 六煞: ['文曲', '水'], 五鬼: ['廉贞', '火'], 绝命: ['破军', '金'], 伏位: ['辅弼', '木'] };
  for (const [star, [s, wx]] of Object.entries(luck)) {
    eq([XING_LUCK[star].星, XING_LUCK[star].五行], [s, wx], `XING_LUCK ${star} 星名五行与《阳宅十书》相符`);
  }
  ok(yzssFlat.includes('伏位天乙無禍殃生氣延年見吉祥') && yzssFlat.includes('五鬼廉貞凶要見') && yzssFlat.includes('絕命定損人口苦禍害見之定不祥'), '《阳宅十书·九星禍福訣》原文在库');
  eq(YOUSTAR_LUCK['生气'], '吉', '九星吉凶：生气吉（《阳宅十书》「生氣延年見吉祥」）');
  eq(YOUSTAR_LUCK['五鬼'], '凶', '九星吉凶：五鬼凶（《阳宅十书》「五鬼廉貞凶要見」）');
}

// 3) 东西四命 + 中五寄宫 + 宅外形/放水/符镇原文在库（供出处点回）
{
  ok(yzssFlat.includes('震巽坎離福德為東四位生人') && yzssFlat.includes('乾坤艮兌福德為西四位生人'), '《阳宅十书·論福元第二》东西四命原文在库');
  for (const g of ['坎', '离', '震', '巽']) eq(houseGuaOf(g).zone, '东四', `东西四命：${g} 属东四（阳宅十书）`);
  for (const g of ['乾', '坤', '艮', '兑']) eq(houseGuaOf(g).zone, '西四', `东西四命：${g} 属西四（阳宅十书）`);
  ok(yzssFlat.includes('男中五則寄坤宮女中五則寄艮宮'), '《阳宅十书·論福元第二》中五寄宫原文在库');
  ok(yzssFlat.includes('人之居處宜以大地山河為主其來脈氣勢最大關係人禍福最為切要'), '《阳宅十书·論宅外形第一》引句逐字在库');
  ok(yzssFlat.includes('陽宅陰宅俱以水法取效'), '《阳宅十书·論放水第七》引句逐字在库');
  ok(yzssFlat.includes('若宅兆既凶又歲月難待惟符鎮一法可保平安'), '《阳宅十书·論符鎮第十》引句逐字在库');
}

/* ---------- 年紫白：对拍《协纪辨方书·卷十四·三元紫白》（2026-10 文献校正） ---------- */
{
  // 盘面阅读序 巽4 离9 坤2 / 震3 中5 兑7 / 艮8 坎1 乾6 → 索引 = 位置
  const ORDER = [4, 9, 2, 3, 5, 7, 8, 1, 6];
  const at = (c, gong) => c.年紫白.盘.split(' | ')[ORDER.indexOf(gong)];

  // 原文「上元 一白中 六白坎 八白震 九紫巽」——上元甲子年（1864）
  const c1864 = flyingStarsChart({ y: 1864, m: 6, d: 15 });
  eq(c1864.年紫白.入中, '一白', '年紫白：1864 上元甲子入中一白（协纪卷十四）');
  eq(at(c1864, 5), '一白', '年紫白：1864 中宫一白');
  eq(at(c1864, 1), '六白', '年紫白：1864 坎宫六白');
  eq(at(c1864, 3), '八白', '年紫白：1864 震宫八白');
  eq(at(c1864, 4), '九紫', '年紫白：1864 巽宫九紫');

  // 原文「中元 一白坤 六白兑 八白离 九紫坎」——中元甲子年（1924）
  const c1924 = flyingStarsChart({ y: 1924, m: 6, d: 15 });
  eq(at(c1924, 2), '一白', '年紫白：1924 坤宫一白');
  eq(at(c1924, 7), '六白', '年紫白：1924 兑宫六白');
  eq(at(c1924, 9), '八白', '年紫白：1924 离宫八白');
  eq(at(c1924, 1), '九紫', '年紫白：1924 坎宫九紫');

  // 原文下元甲子（1984）条作「一白艮 六白防 八白干 九紫兑」：
  // 「干」即乾宫（6），「防」为「巽」的 OCR 讹字（巽宫 4）——四星各占一宫，与我们盘面逐星相符。
  const c1984 = flyingStarsChart({ y: 1984, m: 6, d: 15 });
  eq(at(c1984, 8), '一白', '年紫白：1984 艮宫一白（协纪卷十四）');
  eq(at(c1984, 4), '六白', '年紫白：1984 巽宫六白（原文「防」为「巽」之讹）');
  eq(at(c1984, 6), '八白', '年紫白：1984 乾宫八白（原文「干」即乾）');
  eq(at(c1984, 7), '九紫', '年紫白：1984 兑宫九紫');
}

export const passed = pass;
export const failed = fail;

if (process.argv[1] && process.argv[1].endsWith('geomancy.test.js')) {
  console.log(`\n通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
