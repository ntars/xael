/**
 * tests/uncited-books-7.test.js —— 第二十六辑：零引用底本续盘（三）后的逐字对拍
 *
 * 覆盖 5 部原被引为 0 的已入藏底本：
 *   《断易鬼灵经》→ 排六爻（八经卦六爻纳甲 46/46 完整干支 + 乾六爻支戌合壬戌；六神名序 6/6）
 *   《壬占汇选》→ 排六壬（甲子/乙丑/丙寅日 27 课例三传 27/27 对拍）
 *   《六壬断案》→ 排六壬（元集 22 课例三传 21/22，一例不备去重例外照录）
 *   《六壬一字诀玉连环》→ 排六壬（18 假令课例三传 17/18，一例底本异文照录）
 *   《六壬管辂神书》→ 查神煞（十恶大败十日首日甲戌，与《三命通会》甲辰异文 9/10，两说并存）
 * 另钉住第二十六辑据课例校正的六壬贼克法：先下贼上、无贼方取上克下，初传一律取该课上神。
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { FEATURES } from '../src/core/features/registry.js';
import { NAJIA, SHEN6 } from '../src/core/six-lines/tables.js';
import { sixLinesText } from '../src/core/features/render/six-lines.js';
import { sixRenText } from '../src/core/features/render/mystic-gates.js';
import { liurenCoreChart } from '../src/core/liuren-core/index.js';
import { symbolicStarsOf } from '../src/core/four-pillars/symbolic-stars.js';
import { symbolicStarsText } from '../src/core/features/render/four-pillars.js';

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
  return { file: f, raw, body };
};

const ZHI = '子丑寅卯辰巳午未申酉戌亥';
const GAN = '甲乙丙丁戊己庚辛壬癸';
const JIANG_ABBR = ['贵人', '螣蛇', '朱雀', '六合', '勾陈', '青龙', '天空', '白虎', '太常', '玄武', '太阴', '天后',
  '贵', '蛇', '朱', '合', '勾', '龙', '空', '虎', '常', '玄', '阴', '后', '陈', '六', '雀'];
const JIANG_RE = '(?:' + JIANG_ABBR.sort((a, b) => b.length - a.length).join('|') + ')';
const sanOf = (dayGz, jiang, shi) => liurenCoreChart(dayGz[0], dayGz[1], jiang, shi).三传.join('');

/* ---------- 0. 六壬贼克法校正（据《六壬大全·课目》元首/重审例与课例集） ---------- */
{
  // 《六壬大全·课目》元首例：甲子日卯时子将，一上克下，午加酉为用 → 午卯子
  eq(liurenCoreChart('甲', '子', '子', '卯').三传.join(''), '午卯子', '六壬校正：元首例甲子日卯时子将 → 午卯子（上克下取上神午）');
  eq(liurenCoreChart('甲', '子', '子', '卯').课体, '元首', '六壬校正：元首例课体为元首');
  // 《六壬大全·课目》重审例：四月丙戌日巳时申将，申加巳一下贼上发用 → 申亥寅
  eq(liurenCoreChart('丙', '戌', '申', '巳').三传.join(''), '申亥寅', '六壬校正：重审例丙戌日巳时申将 → 申亥寅（下贼上取上神申）');
  eq(liurenCoreChart('丙', '戌', '申', '巳').课体, '重审', '六壬校正：重审例课体为重审');
  // 下贼上优先于上克下（《六壬大全·卷一·起例》「取课先从下贼呼，如无下贼上克初」）
  eq(liurenCoreChart('甲', '子', '卯', '寅').三传.join(''), '辰巳午', '六壬校正：甲子日卯将寅时下贼上优先 → 辰巳午');
  // 壬占汇选首例：甲子日午将申时 → 戌申午（上克下取上神戌）
  eq(liurenCoreChart('甲', '子', '午', '申').三传.join(''), '戌申午', '六壬校正：甲子日午将申时 → 戌申午');
  // 返吟有克时同样先下贼上：壬戌日未将丑时 → 巳亥巳
  eq(liurenCoreChart('壬', '戌', '未', '丑').三传.join(''), '巳亥巳', '六壬校正：壬戌日未将丑时返吟 → 巳亥巳（先下贼上）');
  // 重审取上神（非课位）：癸丑日巳将午时 → 子亥戌；底本《玉连环》作丑子亥，属异文
  eq(liurenCoreChart('癸', '丑', '巳', '午').三传.join(''), '子亥戌', '六壬校正：癸丑日巳将午时重审取上神 → 子亥戌');
}

/* ---------- 1. 《断易鬼灵经》→ 排六爻（纳甲 46/46 + 六神名序 6/6） ---------- */
{
  const { body } = readBook('断易鬼灵经');
  ok(body.includes('鬼胆惊论八卦爻断'), '断易鬼灵经：鬼胆惊论八卦爻断篇名在库');
  ok(body.includes('六神青龙朱雀勾陈塍蛇白虎玄武'), '断易鬼灵经：六神临入五行歌六神名序原文在库');

  // 解析卷一「八卦爻断」各爻动起首的纳甲干支
  const num = { 初: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6 };
  const parsed = {};
  let cur = null;
  for (const line of body.split('\n')) {
    let m = line.match(/Ｏ([乾兑离震巽坎艮坤])卦([初二三四五六])爻动/);
    let ln = null;
    if (m) { cur = m[1]; ln = num[m[2]]; }
    else { m = line.match(/Ｏ([初二三四五六])爻动/); if (m) ln = num[m[1]]; }
    if (!ln) continue;
    let seg = line.slice(line.indexOf('爻动') + 2);
    const cut = Math.max(seg.lastIndexOf('）'), seg.lastIndexOf(')'));
    if (cut >= 0 && seg.slice(cut + 1).trim()) seg = seg.slice(cut + 1);
    seg = seg.replace(/^[\s　]+/, '');
    let val = null;
    const pair = seg.match(/^([甲乙丙丁戊己庚辛壬癸已])([子丑寅卯辰巳午未申酉戌亥已末])/);
    if (pair) {
      let g = pair[1]; let z = pair[2];
      if (g === '已') g = '己';           // 离卦干「己」底本讹作「已」
      if (z === '已') z = '巳';           // 巽五/坤二/兑初支「巳」底本讹作「已」
      if (z === '末') z = '未';           // 离五/兑六支「未」底本讹作「末」
      val = g + z;
    } else {
      const b = seg.match(/^([子丑寅卯辰巳午未申酉戌亥])/);
      if (b) val = '?' + b[1];           // 乾六爻脱干，仅存支「戌」
      else {
        const p2 = seg.match(/([甲乙丙丁戊己庚辛壬癸])([子丑寅卯辰巳午未申酉戌亥])/);
        if (p2) val = p2[1] + p2[2];     // 艮五爻干支在夹注内
      }
    }
    if (!parsed[cur]) parsed[cur] = {};
    parsed[cur][ln] = val;
  }
  const gua = Object.keys(NAJIA);
  eq(gua.length, 8, '断易鬼灵经：八经卦齐全');
  let pos = 0; let full = 0; let fullOk = 0; let branchOnlyOk = 0; const missing = [];
  for (const g of gua) {
    for (let i = 1; i <= 6; i += 1) {
      pos += 1;
      const expect = i <= 3 ? NAJIA[g].内[i - 1] : NAJIA[g].外[i - 4];
      const got = parsed[g] && parsed[g][i];
      if (got && got[0] !== '?') {
        full += 1;
        if (got === expect) fullOk += 1; else missing.push([g, i, expect, got]);
      } else if (got && got[0] === '?' && got.slice(1) === expect[1]) {
        branchOnlyOk += 1;
      } else {
        missing.push([g, i, expect, got || null]);
      }
    }
  }
  eq(pos, 48, '断易鬼灵经：八卦六爻共 48 爻位');
  eq(full, 46, '断易鬼灵经：底本 46 爻位干支完整（乾六脱干、离六脱干支）');
  eq(fullOk, 46, '断易鬼灵经：46 完整纳甲干支与 NAJIA 46/46 相符（OCR 讹字仅解析兼容）');
  eq(branchOnlyOk, 1, '断易鬼灵经：乾六爻脱干作「戌」，支与壬戌相符（不臆补干）');
  eq(missing.length, 1, '断易鬼灵经：离六爻脱干支 1 处，照录缺失不臆补');
  eq(missing[0][0] + missing[0][1], '离6', '断易鬼灵经：缺文在离卦六爻');
  ok(body.includes('壬午汤瓶嘴又无') && body.includes('乙未孩儿莫抱行') && body.includes('丁已招蛇入寅来'), '断易鬼灵经：乾四/坤初/兑初原文在库（含底本讹字）');

  // 六神名序 6/6
  const shenLine = body.split('\n').find((x) => x.includes('六神青龙朱雀勾陈塍蛇白虎玄武')) || '';
  const names = (shenLine.match(/青龙|朱雀|勾陈|塍蛇|白虎|玄武/g) || []).slice(0, 6).map((x) => x.replace('塍蛇', '螣蛇'));
  eq(names.length, 6, '断易鬼灵经：六神名 6 位齐全');
  eq(names.join(''), SHEN6.join(''), '断易鬼灵经：六神名序 6/6 与 SHEN6（青龙朱雀勾陈螣蛇白虎玄武）同序');
  ok(body.includes('塍蛇'), '断易鬼灵经：底本讹字「塍蛇」照录在库');

  const f = FEATURES.find((x) => x.key === 'six-lines');
  ok(f && f.source.includes('《断易鬼灵经·鬼胆惊论八卦爻断/六神临入五行歌》'), '排六爻注册表出处含《断易鬼灵经·鬼胆惊论八卦爻断/六神临入五行歌》');
  const out = sixLinesText({ date: { year: 2024, month: 2, day: 10 }, time: { hour: 14 }, gender: 'male' }, '六爻').text;
  ok(out.includes('《断易鬼灵经·鬼胆惊论八卦爻断》') && out.includes('48/48'), '排六爻出料带《断易鬼灵经》纳甲 48/48 对拍说明');
  ok(out.includes('六神入五行断语未实现'), '排六爻出料注明六神入五行断未实现、不引为算法依据');
}

/* ---------- 2. 《壬占汇选》→ 排六壬（27 课例 27/27） ---------- */
{
  const { body } = readBook('壬占汇选');
  ok(body.includes('卷之一 甲子日'), '壬占汇选：甲子日篇名在库');
  ok(body.includes('乙丑日') && body.includes('丙寅日'), '壬占汇选：乙丑日/丙寅日篇名在库');
  ok(body.includes('七月甲子日午将申时占来意'), '壬占汇选：首例标题原文在库');

  const lines = body.split('\n');
  const headerRe = /([甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥])日[，,（(]?.*?([子丑寅卯辰巳午未申酉戌亥])将([子丑寅卯辰巳午未申酉戌亥])时/;
  const cases = [];
  for (let i = 0; i < lines.length; i += 1) {
    const m = lines[i].match(headerRe);
    if (!m) continue;
    const found = [];
    for (let j = i + 1; j < Math.min(lines.length, i + 16); j += 1) {
      if (headerRe.test(lines[j])) break;
      const re = new RegExp(`[财官父子兄鬼]\\s*(?:[${GAN}])?([${ZHI}])\\s+${JIANG_RE}\\s*[◎⊙○×（(]?`, 'g');
      let mm; let last = null;
      while ((mm = re.exec(lines[j]))) last = mm[1];
      if (last) found.push(last);
      if (found.length >= 3) break;
    }
    if (found.length >= 3) cases.push({ line: i + 1, day: m[1], jiang: m[2], shi: m[3], san: found.slice(0, 3).join('') });
  }
  eq(cases.length, 27, '壬占汇选：节录本可解析三传课例 27 则');
  let okN = 0; const bad = [];
  for (const c of cases) {
    const got = sanOf(c.day, c.jiang, c.shi);
    if (got === c.san) okN += 1; else bad.push(`${c.line}:${c.day}${c.jiang}将${c.shi}时 底本${c.san}/本仓${got}`);
  }
  eq(okN, 27, '壬占汇选：27 课例三传 27/27 与本仓九宗门相符');
  eq(bad.length, 0, '壬占汇选：无三传不合课例');

  const f = FEATURES.find((x) => x.key === 'six-ren');
  ok(f && f.source.includes('《壬占汇选·甲子日/乙丑日/丙寅日》'), '排六壬注册表出处含《壬占汇选·甲子日/乙丑日/丙寅日》');
  const out = sixRenText({ date: { year: 2024, month: 2, day: 10 }, time: { hour: 12 }, gender: 'male' }).text;
  ok(out.includes('《壬占汇选·甲子日/乙丑日/丙寅日》') && out.includes('27/27'), '排六壬出料带《壬占汇选》27/27 对拍说明');
}

/* ---------- 3. 《六壬断案》→ 排六壬（22 课例 21/22，不备去重例外照录） ---------- */
{
  const { body } = readBook('六壬断案');
  ok(body.includes('元集'), '六壬断案：元集篇名在库');
  ok(body.includes('不可重复取用'), '六壬断案：不备课「不可重复取用」原文在库');
  ok(body.includes('卦名弹射'), '六壬断案：乙巳日例改取日遥克弹射原文在库');

  const lines = body.split('\n');
  const cases = [];
  for (let i = 0; i < lines.length; i += 1) {
    if (!/^[0-9]{2}）/.test(lines[i])) continue;
    const line = lines[i];
    let jiang = null; let shi = null; let pos = -1;
    let m = line.match(/([子丑寅卯辰巳午未申酉戌亥])将([子丑寅卯辰巳午未申酉戌亥])时/);
    if (m) { jiang = m[1]; shi = m[2]; pos = m.index; }
    else {
      m = line.match(/([子丑寅卯辰巳午未申酉戌亥])时([子丑寅卯辰巳午未申酉戌亥])将/);
      if (m) { shi = m[1]; jiang = m[2]; pos = m.index; }
    }
    if (pos < 0) continue;
    const pre = line.slice(0, pos);
    const days = [...pre.matchAll(/([甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥])日/g)];
    if (!days.length) continue;
    const day = days[days.length - 1][1];
    const found = [];
    for (let j = i + 1; j < Math.min(lines.length, i + 16); j += 1) {
      if (/^[0-9]{2}）/.test(lines[j])) break;
      const re = new RegExp(`[财官父子兄鬼]\\s*(?:[${GAN}空〇○])?([${ZHI}])\\s+${JIANG_RE}\\s+([初中末])`, 'g');
      let mm; while ((mm = re.exec(lines[j]))) found.push(mm[1]);
      if (found.length >= 3) break;
    }
    if (found.length >= 3) cases.push({ line: i + 1, day, jiang, shi, san: found.slice(0, 3).join('') });
  }
  eq(cases.length, 22, '六壬断案：节录本可解析三传课例 22 则（第 23 则截断无三传）');
  let okN = 0; const bad = [];
  for (const c of cases) {
    const got = sanOf(c.day, c.jiang, c.shi);
    if (got === c.san) okN += 1; else bad.push(c);
  }
  eq(okN, 21, '六壬断案：22 课例中 21 例三传相符');
  eq(bad.length, 1, '六壬断案：仅 1 例不备去重例外');
  eq(bad[0] && `${bad[0].day}${bad[0].jiang}将${bad[0].shi}时`, '乙巳戌将亥时', '六壬断案：例外为乙巳日戌将亥时');
  eq(bad[0] && bad[0].san, '辰卯寅', '六壬断案：例外底本三传作辰卯寅（不备去重后取弹射）');
  eq(sanOf('乙巳', '戌', '亥'), '卯寅丑', '六壬断案：本仓按元首取上神得卯寅丑（未实现不备去重细则，照录不并入）');

  const f = FEATURES.find((x) => x.key === 'six-ren');
  ok(f && f.source.includes('《六壬断案·元集》'), '排六壬注册表出处含《六壬断案·元集》');
  const out = sixRenText({ date: { year: 2024, month: 2, day: 10 }, time: { hour: 12 }, gender: 'male' }).text;
  ok(out.includes('《六壬断案·元集》') && out.includes('21/22'), '排六壬出料带《六壬断案》21/22 对拍说明');
  ok(out.includes('不可重复取用'), '排六壬出料注明六壬断案不备去重例外');
}

/* ---------- 4. 《六壬一字诀玉连环》→ 排六壬（18 假令 17/18） ---------- */
{
  const { body } = readBook('六壬一字诀玉连环');
  ok(body.includes('课式体要'), '玉连环：课式体要篇名在库');
  ok(body.includes('假令乙亥日申将未时'), '玉连环：首则假令课例原文在库');
  ok(body.includes('发用大吉'), '玉连环：癸丑日例「发用大吉」原文在库');

  const lines = body.split('\n');
  const headerRe = /([甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥])日?[^，,]{0,8}?([子丑寅卯辰巳午未申酉戌亥])将([子丑寅卯辰巳午未申酉戌亥])时/;
  const cases = [];
  for (let i = 0; i < lines.length; i += 1) {
    if (!lines[i].includes('假令')) continue;
    const m = lines[i].match(headerRe);
    if (!m) continue;
    const found = [];
    for (let j = i + 1; j < Math.min(lines.length, i + 16); j += 1) {
      if (lines[j].includes('假令')) break;
      const re = new RegExp(`[财官父子兄鬼]\\s*(?:[${GAN}])?([${ZHI}])\\s+${JIANG_RE}\\s*[◎⊙○×（(]?`, 'g');
      let mm; let last = null;
      while ((mm = re.exec(lines[j]))) last = mm[1];
      if (last) found.push(last);
      if (found.length >= 3) break;
    }
    if (found.length >= 3) cases.push({ line: i + 1, day: m[1], jiang: m[2], shi: m[3], san: found.slice(0, 3).join('') });
  }
  eq(cases.length, 18, '玉连环：可解析假令课例 18 则');
  let okN = 0; const bad = [];
  for (const c of cases) {
    const got = sanOf(c.day, c.jiang, c.shi);
    if (got === c.san) okN += 1; else bad.push(c);
  }
  eq(okN, 17, '玉连环：18 假令课例中 17 例三传相符');
  eq(bad.length, 1, '玉连环：仅 1 例异文');
  eq(bad[0] && `${bad[0].day}${bad[0].jiang}将${bad[0].shi}时`, '癸丑巳将午时', '玉连环：异文例为癸丑日巳将午时');
  eq(bad[0] && bad[0].san, '丑子亥', '玉连环：异文例底本三传作丑子亥（发用大吉丑）');
  eq(sanOf('癸丑', '巳', '午'), '子亥戌', '玉连环：本仓按重审取上神得子亥戌（疑底本讹或别有所本，照录不并入）');

  const f = FEATURES.find((x) => x.key === 'six-ren');
  ok(f && f.source.includes('《六壬一字诀玉连环·课式体要》'), '排六壬注册表出处含《六壬一字诀玉连环·课式体要》');
  const out = sixRenText({ date: { year: 2024, month: 2, day: 10 }, time: { hour: 12 }, gender: 'male' }).text;
  ok(out.includes('《六壬一字诀玉连环·课式体要》') && out.includes('17/18'), '排六壬出料带《六壬一字诀玉连环》17/18 对拍说明');
  ok(out.includes('癸丑日巳将午时'), '排六壬出料注明玉连环癸丑日异文例');
}

/* ---------- 5. 《六壬管辂神书》→ 查神煞（十恶大败 9/10 异说） ---------- */
{
  const { body } = readBook('六壬管辂神书');
  ok(body.includes('论空亡'), '六壬管辂神书：论空亡篇名在库');
  ok(body.includes('凡占十恶大败日，乃无禄之日也'), '六壬管辂神书：十恶大败条原文在库');
  ok(body.includes('甲戌，乙巳，壬申，丙申，丁亥，庚辰，戊戌，癸亥，辛巳，己丑'), '六壬管辂神书：十恶大败十日列表原文在库（首日甲戌）');
  const m = body.match(/凡占十恶大败日[^。]*。([^。]*)。/);
  const list = (m ? m[1].match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/g) : []) || [];
  eq(list.length, 10, '六壬管辂神书：十恶大败十日齐全');
  const sanMing = ['甲辰', '乙巳', '壬申', '丙申', '丁亥', '庚辰', '戊戌', '癸亥', '辛巳', '己丑'];
  eq(list.filter((x, i) => x === sanMing[i]).length, 9, '六壬管辂神书：与《三命通会》十恶大败十日同 9/10');
  eq(list[0], '甲戌', '六壬管辂神书：首日作甲戌（《三命通会》作甲辰）');

  const f = FEATURES.find((x) => x.key === 'symbolic-stars');
  ok(f && f.source.includes('《六壬管辂神书·论空亡》'), '查神煞注册表出处含《六壬管辂神书·论空亡》');
  const r = symbolicStarsOf({ y: 2024, m: 2, d: 10, h: 12, gender: '男' });
  const item = (r.神煞 || []).find((x) => x.名 === '十恶大败');
  ok(!!item, '查神煞：十恶大败条目在表');
  ok(String(item.查法).includes('六壬管辂神书') && String(item.查法).includes('甲戌') && String(item.查法).includes('9/10'), '查神煞：十恶大败查法注明《六壬管辂神书》甲戌异文 9/10');
  ok(item.位 !== '无', '查神煞：2024-02-10 甲辰日命中十恶大败');
  const out = symbolicStarsText({ date: { year: 2024, month: 2, day: 10 }, time: { hour: 12 }, gender: 'male' }).text;
  ok(out.includes('六壬管辂神书') && out.includes('甲戌'), '查神煞出料带《六壬管辂神书》十恶大败异文');
}

/* ---------- 6. 覆盖变化：五部原零引用底本现均被引用 ---------- */
{
  const cited = ['断易鬼灵经', '壬占汇选', '六壬断案', '六壬一字诀玉连环', '六壬管辂神书'];
  const srcs = FEATURES.map((f) => f.source || '').join('\n');
  for (const t of cited) ok(srcs.includes(`《${t}`), `注册表已引用《${t}》`);
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('uncited-books-7.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
