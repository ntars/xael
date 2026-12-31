/**
 * tests/uncited-books-2.test.js —— 第九辑：零引用底本接入算法出处后的逐字对拍
 *
 * 覆盖 5 部原被引为 0 的已入藏底本：
 *   《卜筮全书》《周易尚占》《易冒》《文王金钱课》《事林广记前集》
 * 对拍：纳甲（干/支）、八宫世应、六亲取用、六神起例、月相四段、二十八宿；
 * 底本 OCR 讹字只在解析时兼容并注明，不改底本正文。
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { NAJIA, qinOf, SHI_YING, SHEN6, SHEN_OF_GAN, PALACES } from '../src/core/six-lines/tables.js';
import { BAGONG, SHI_YING as JF_SHI_YING } from '../src/core/jingfang-bagong/index.js';
import { moonPhase } from '../src/core/astrology-cn/index.js';
import { YANQIN_28 } from '../src/core/yanqin/index.js';
import { FEATURES } from '../src/core/features/registry.js';
import { sixLinesText } from '../src/core/features/render/six-lines.js';
import { astrologyCnText } from '../src/core/features/render/independent.js';
import { yanqinText } from '../src/core/features/render/extra.js';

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
const ent = { date: { year: 2024, month: 2, day: 10 }, time: { hour: 12 }, gender: 'male' };

/* ---------- 1. 《卜筮全书·纳甲歌》：48 支 + 16 干（OCR 兼容） ---------- */
{
  const { body } = readBook('卜筮全书');
  ok(body.includes('乾金甲子外壬午，【子寅辰午申戍】') && body.includes('坎水戊寅外戊申，【寅辰午申戊子】') && body.includes('离火巳卯外巳酉，【卯丑亥酉未巳】'), '卜筮全书：纳甲歌原文在库（含底本 戍/戊/巳 OCR 讹字）');
  const seg = body.slice(body.indexOf('乾金甲子外壬午'), body.indexOf('…（中略）…'));
  const re = /([乾坎艮震巽离坤兑])[金木水火土]([甲乙丙丁戊己庚辛壬癸巳])([子丑寅卯辰巳午未申酉戌亥戍])外([甲乙丙丁戊己庚辛壬癸巳])([子丑寅卯辰巳午未申酉戌亥戍])，【([^】]+)】/g;
  const rows = [...seg.matchAll(re)];
  eq(rows.length, 8, '卜筮全书：纳甲歌八经卦齐全');
  let bcnt = 0, bdiff = 0, scnt = 0, sdiff = 0;
  for (const m of rows) {
    const g = m[1]; const n = NAJIA[g];
    // 底本 OCR：天干「巳」当作「己」；地支「戍/戊」当作「戌」（仅解析兼容，不改底本）
    const is = m[2].replace('巳', '己'); const os = m[4].replace('巳', '己');
    scnt += 2; if (is !== n.内[0][0]) sdiff += 1; if (os !== n.外[0][0]) sdiff += 1;
    const seq = [...m[6]].map((c) => (c === '戍' || c === '戊' ? '戌' : c)).join('');
    const exp = [...n.内, ...n.外].map((x) => x[1]).join('');
    bcnt += 6; if (seq !== exp) bdiff += 1;
  }
  eq(bcnt, 48, '卜筮全书：纳甲歌 8×6 = 48 支');
  eq(bdiff, 0, '卜筮全书：纳甲地支 48/48 与 NAJIA 相符（戍/戊 OCR 兼容）');
  eq(scnt, 16, '卜筮全书：纳甲内外天干 16 项');
  eq(sdiff, 0, '卜筮全书：纳甲天干 16/16 与 NAJIA 相符（巳→己 OCR 兼容）');
}

/* ---------- 2. 《周易尚占》：纳甲 16 干 + 世应 8 组 + 六亲 5 条 + 六神 10 干 6 爻 ---------- */
{
  const { body } = readBook('周易尚占');
  ok(body.includes('乾纳甲也，坤纳乙也，艮纳丙也，兑纳丁也，坎纳戊也，离纳己也，震纳庚也，巽纳辛也，乾又纳壬也，坤又纳癸也'), '周易尚占：天干纳甲原文在库');
  const stems = { 乾: ['甲', '壬'], 坤: ['乙', '癸'], 艮: ['丙', '丙'], 兑: ['丁', '丁'], 坎: ['戊', '戊'], 离: ['己', '己'], 震: ['庚', '庚'], 巽: ['辛', '辛'] };
  let sdiff = 0;
  for (const [g, [si, so]] of Object.entries(stems)) {
    if (NAJIA[g].内[0][0] !== si || NAJIA[g].外[0][0] !== so) sdiff += 1;
  }
  eq(sdiff, 0, '周易尚占：天干纳甲 8 卦 16 干与 NAJIA 相符');
  ok(body.includes('八纯卦，世上') && body.includes('一世卦，应在四') && body.includes('八纯卦，应在三') && body.includes('游魂卦，应在初') && body.includes('归魂卦，应在上'), '周易尚占：起世应原文在库');
  eq(SHI_YING.map((x) => [x.世, x.应]), [[6, 3], [1, 4], [2, 5], [3, 6], [4, 1], [5, 2], [4, 1], [3, 6]], '周易尚占：起世应八组与 SHI_YING 相符（本宫/一世…归魂）');
  ok(body.includes('生我为父母，我生为子孙，克我为官鬼，我克为妻财，比和为兄弟'), '周易尚占：定六亲原文在库');
  const qin = { 土: '父母', 水: '子孙', 火: '官鬼', 木: '妻财', 金: '兄弟' };
  eq(Object.entries(qin).filter(([wx, q]) => qinOf(wx, '金') !== q).length, 0, '周易尚占：定六亲 5 条与 qinOf 相符（本宫金）');
  ok(body.includes('甲乙日起青龙，丙丁日起朱雀，戊日起勾陈，己日起腾蛇，庚辛日起白虎，壬癸日起玄武'), '周易尚占：定六神起例原文在库');
  const start = { 甲: '青龙', 乙: '青龙', 丙: '朱雀', 丁: '朱雀', 戊: '勾陈', 己: '螣蛇', 庚: '白虎', 辛: '白虎', 壬: '玄武', 癸: '玄武' };
  eq(Object.entries(start).filter(([g, s]) => SHEN_OF_GAN[g] !== s).length, 0, '周易尚占：定六神 10 干起例与 SHEN_OF_GAN 相符');
  eq(SHEN6, ['青龙', '朱雀', '勾陈', '螣蛇', '白虎', '玄武'], '周易尚占：六神六爻次序与 SHEN6 相符');
}

/* ---------- 3. 《易冒》：纳甲 8 卦 48 支 + 乾宫八世世次 ---------- */
{
  const { body } = readBook('易冒');
  const seg = body.slice(body.indexOf('纳甲章第四'), body.indexOf('五行章第五'));
  ok(seg.includes('乾纳子寅辰午申戌') && seg.includes('坤纳未巳卯丑亥酉') && seg.includes('巽纳丑亥酉未巳卯') && seg.includes('离纳卯丑亥酉未巳') && seg.includes('兑纳巳卯丑亥酉未'), '易冒：纳甲章五行显式地支在库');
  ok(seg.includes('长子袭之') && seg.includes('则纳寅辰午申戌子') && seg.includes('则纳辰午申戌子寅'), '易冒：纳甲章三男袭位在库');
  const explicit = { 乾: '子寅辰午申戌', 坤: '未巳卯丑亥酉', 巽: '丑亥酉未巳卯', 离: '卯丑亥酉未巳', 兑: '巳卯丑亥酉未' };
  let diff = 0, cnt = 0;
  for (const [g, seq] of Object.entries(explicit)) {
    const exp = [...NAJIA[g].内, ...NAJIA[g].外].map((x) => x[1]).join('');
    cnt += 6; if (seq !== exp) diff += 1;
  }
  const derived = { 震: '子寅辰午申戌', 坎: '寅辰午申戌子', 艮: '辰午申戌子寅' };
  for (const [g, seq] of Object.entries(derived)) {
    const exp = [...NAJIA[g].内, ...NAJIA[g].外].map((x) => x[1]).join('');
    cnt += 6; if (seq !== exp) diff += 1;
  }
  eq(cnt, 48, '易冒：纳甲八经卦 48 支');
  eq(diff, 0, '易冒：纳甲 48/48 与 NAJIA 相符（含三男袭位推导）');
  ok(body.includes('自乾六世，姤一世，遁二世，否三世，观四世，剥五世') && body.includes('晋四世，大有三世'), '易冒：世应章乾宫八世原文在库');
  const want = [6, 1, 2, 3, 4, 5, 4, 3];
  const got = BAGONG.乾.map((g) => JF_SHI_YING[['乾', '姤', '遁', '否', '观', '剥', '晋', '大有'].indexOf(g)].世);
  eq(got, want, '易冒：乾宫八卦世次与京房八宫世应相符（6/1/2/3/4/5/4/3）');
  ok(body.includes('生我者为父母') && body.includes('克我者为官鬼') && body.includes('比和者为兄弟') && body.includes('我生者为子') && body.includes('我克者为财'), '易冒：六亲章取用原文在库');
}

/* ---------- 4. 《文王金钱课》：混天甲子 48 支 + 六亲装卦 25 条（OCR 兼容） ---------- */
{
  const { body } = readBook('文王金钱课');
  ok(body.includes('巽宫内卦丑亥酉□外卦未己卯') && body.includes('兑宫内卦己卯丑□外卦亥酉未'), '文王金钱课：混天甲子原文在库（含底本 己→巳 OCR 讹字）');
  const seg = body.slice(body.indexOf('混天甲子'), body.indexOf('六亲装卦'));
  let cnt = 0, diff = 0, rows = 0;
  for (const line of seg.split('\n').map((x) => x.trim()).filter((x) => /宫[内外]卦/.test(x))) {
    const m = line.match(/([乾震坎艮巽离坤兑]+)宫[内]?卦?([子丑寅卯辰巳午未申酉戌亥己]+)□?外卦([子丑寅卯辰巳午未申酉戌亥己]+)/);
    if (!m) continue;
    rows += 1;
    const seq = [...(m[2].replace(/己/g, '巳') + m[3].replace(/己/g, '巳'))];
    for (const g of m[1]) {
      const exp = [...NAJIA[g].内, ...NAJIA[g].外].map((x) => x[1]).join('');
      cnt += 6; if (seq.join('') !== exp) diff += 1;
    }
  }
  eq(rows, 7, '文王金钱课：混天甲子七行（乾震合行）');
  eq(cnt, 48, '文王金钱课：混天甲子 8×6 = 48 支');
  eq(diff, 0, '文王金钱课：混天甲子 48/48 与 NAJIA 相符（己→巳 OCR 兼容）');
  const seg2 = body.slice(body.indexOf('六亲装卦'), body.indexOf('贵人歌'));
  const map = { 兄: '兄弟', 父: '父母', 财: '妻财', 鬼: '官鬼', 子: '子孙' };
  let qcnt = 0, qdiff = 0;
  for (const line of seg2.split('\n').map((x) => x.trim()).filter((x) => /属[金木水火土]/.test(x))) {
    const g = line.match(/属([金木水火土])/)[1];
    for (const m of line.matchAll(/([金木水火土])(?:为)?(兄|父|财|鬼|子)|(兄|父|财|鬼|子)(?:是|为)([金木水火土])/g)) {
      const wx = m[1] || m[4]; const q = map[m[2] || m[3]];
      qcnt += 1; if (qinOf(wx, g) !== q) qdiff += 1;
    }
  }
  eq(qcnt, 25, '文王金钱课：六亲装卦 5 宫×5 条 = 25 条');
  eq(qdiff, 0, '文王金钱课：六亲装卦 25/25 与 qinOf 相符');
}

/* ---------- 5. 《事林广记前集》：晦朔弦望（月相四段）+ 二十八宿 28/28 ---------- */
{
  const { body } = readBook('事林广记前集');
  ok(body.includes('初一为朔') && body.includes('十五为望') && body.includes('初七八') && body.includes('上弦') && body.includes('二十二三') && body.includes('下弦') && body.includes('谓之晦'), '事林广记前集：晦朔弦望原文在库');
  eq([moonPhase(1), moonPhase(7), moonPhase(15), moonPhase(22)], ['朔（新月）', '上弦（盈）', '望（满月）', '下弦（亏）'], '事林广记前集：月相四段 初一朔/初七八上弦/十五望/二十二三下弦 与 moonPhase 相符');
  eq(moonPhase(30), '朔（新月）', '事林广记前集：三十日晦在本仓四段月相中并入朔（未单列，如实记录）');
  const seg = body.slice(body.indexOf('东宫苍龙'), body.indexOf('东宫苍龙') + 120);
  const m = seg.match(/东宫苍龙([角亢氐房心尾箕]+)南宫朱鸟([井鬼柳星张翼轸]+)西宫咸池([奎娄胃昴毕觜参]+)北宫玄武([斗牛女虚危室壁]+)/);
  ok(!!m, '事林广记前集：四方七宿原文在库');
  const book28 = m ? [...m[1], ...m[2], ...m[3], ...m[4]] : [];
  eq(book28.length, 28, '事林广记前集：二十八宿 28 宿齐全');
  eq([...book28].sort().join(''), YANQIN_28.map((x) => x.宿).sort().join(''), '事林广记前集：二十八宿 28/28 与 YANQIN_28 宿名相符');
}

/* ---------- 6. 出处引用与出料 ---------- */
{
  const f6 = FEATURES.find((x) => x.key === 'six-lines');
  ok(f6 && f6.source.includes('《卜筮全书·纳甲歌》') && f6.source.includes('《周易尚占·天干纳甲图/起世应/定六亲/定六神》'), '排六爻注册表出处含《卜筮全书》《周易尚占》');
  ok(f6 && f6.source.includes('《易冒·纳甲章第四/世应章第八》') && f6.source.includes('《文王金钱课·混天甲子/六亲装卦》'), '排六爻注册表出处含《易冒》《文王金钱课》');
  const fa = FEATURES.find((x) => x.key === 'astrology-cn');
  const fy = FEATURES.find((x) => x.key === 'yanqin');
  ok(fa && fa.source.includes('《事林广记前集·晦朔弦望》'), '查周天注册表出处含《事林广记前集·晦朔弦望》');
  ok(fy && fy.source.includes('《事林广记前集·二十八宿》'), '查禽星注册表出处含《事林广记前集·二十八宿》');
  const t6 = sixLinesText(ent, '六爻').text;
  ok(t6.includes('卜筮全书·纳甲歌') && t6.includes('周易尚占') && t6.includes('易冒') && t6.includes('文王金钱课'), '排六爻出料带四部新参证底本');
  ok(astrologyCnText(ent).text.includes('事林广记前集·晦朔弦望'), '查周天出料带《事林广记前集·晦朔弦望》参证');
  ok(yanqinText(ent, '角').text.includes('事林广记前集·二十八宿'), '查禽星出料带《事林广记前集·二十八宿》参证');
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('uncited-books-2.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
