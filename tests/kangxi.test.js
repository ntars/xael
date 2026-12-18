/**
 * tests/kangxi.test.js —— 康熙字典查字 / 五格 / 三才 / 81 数理 / 出料与入口
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import {
  strokeOf, strokesOf, computeWuge, sancai, gradeByScore, shuli,
  numericElement, relation, analyzeName, explain,
} from '../src/core/kangxi/index.js';
import { kangxiText, wugeText } from '../src/core/features/render/kangxi.js';
import { seedJsonData } from '../src/core/common/lazy-data.js';
import { analyze } from '../src/core/features/analyzer.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ds = JSON.parse(readFileSync(join(ROOT, 'src/core/kangxi/data/kangxi.json'), 'utf8'));

let pass = 0, fail = 0;
function eq(actual, expected, label) {
  const a = typeof actual === 'object' ? JSON.stringify(actual) : String(actual);
  const e = typeof expected === 'object' ? JSON.stringify(expected) : String(expected);
  if (a === e) pass += 1;
  else { fail += 1; console.error(`✗ ${label}: 期望 ${e}，实际 ${a}`); }
}
function ok(cond, label) { if (cond) pass += 1; else { fail += 1; console.error(`✗ ${label}`); } }

/* ---- 数据规模 ---- */
eq(Object.keys(ds).length, 102999, '康熙数据集 102999 字');

/* ---- 康熙笔画 19 例（原包站点实测样本） ---- */
const CASES = {
  强: 12, 妍: 7, 伟: 11, 静: 16, 日: 4, 月: 4, 江: 7, 林: 8, 炎: 8,
  山: 3, 金: 8, 一: 1, 的: 8, 菲: 14, 磊: 15, 淑: 12, 慧: 15, 豪: 14, 明: 8,
};
for (const [ch, n] of Object.entries(CASES)) eq(strokeOf(ch, ds).strokes, n, `康熙笔画 ${ch}=${n}`);

const ming = strokeOf('明', ds);
eq([ming.strokes, ming.radical, ming.radicalChar, ming.extra, ming.pinyin], [8, 72, '日', 4, 'míng'], '明：部首日·部外4·笔画8');
eq(strokeOf('强', ds).traditional, '強', '强之繁体作強');
eq(strokeOf('王', ds).extra, -1, '王在 Unihan 部外 -1（合数 4，不改原数据）');
eq(strokeOf('A', ds).found, false, '非汉字不在数据集内');
let threw = false; try { strokesOf('A', ds); } catch { threw = true; }
ok(threw, 'strokesOf 遇缺字抛错');

/* ---- 数理五行与生克 ---- */
eq(numericElement(1), '木', '数理 1 → 木');
eq(numericElement(11), '木', '数理 11 尾数 1 → 木');
eq(numericElement(17), '金', '数理 17 尾数 7 → 金');
eq(numericElement(30), '水', '数理 30 尾数 0 → 水');
eq(relation('木', '火'), '相生', '木生火');
eq(relation('火', '木'), '受生', '火受木生');
eq(relation('木', '土'), '相克', '木克土');
eq(relation('土', '木'), '受克', '土受木克');
eq(relation('水', '水'), '比和', '水与水比和');

/* ---- 81 数理 ---- */
eq(shuli(81).normalized, 81, '81 不过 81 不减');
eq(shuli(82).normalized, 2, '82 减 80 为 2');
eq(shuli(82).level, '凶', '2 数理为凶');
eq(shuli(8).level, '吉', '8 数理为吉');

/* ---- 五格 ---- */
const w1 = computeWuge([4], [8]);
eq([w1.tian.value, w1.ren.value, w1.di.value, w1.wai.value, w1.zong.value], [5, 12, 9, 2, 12], '王明五格 5/12/9/2/12');
const w2 = computeWuge([4], [3, 8]);
eq([w2.tian.value, w2.ren.value, w2.di.value, w2.wai.value, w2.zong.value], [5, 7, 11, 9, 15], '单姓双名 4+3+8 五格 5/7/11/9/15');
const w3 = computeWuge([8, 17], [10]);
eq([w3.tian.value, w3.ren.value, w3.di.value, w3.wai.value, w3.zong.value], [25, 27, 11, 9, 35], '复姓单名 8+17+10 五格 25/27/11/9/35');

/* ---- 三才 ---- */
const sc = sancai(5, 12, 9);
eq([sc.combo, sc.score, sc.grade], ['土木水', 0, '平'], '王明三才 土木水·平');
eq(sancai(3, 5, 7).grade, '大吉', '两段相生（火土金）→ 大吉');
eq(gradeByScore(-3), '凶', '-3 → 凶（非大凶）');
eq(gradeByScore(-4), '大凶', '-4 → 大凶');

/* ---- 整名 ---- */
const r = analyzeName('王明', ds);
eq([r.surname, r.given, r.chars.length], ['王', '明', 2], '王明拆姓与名');
ok(explain(r).length >= 5 && explain(r).some((x) => x.includes('三才：土木水')), 'explain 输出三才行');
const r2 = analyzeName('欧阳修', ds);
eq(r2.surname, '欧阳', '欧阳修自动识别复姓');
const r3 = analyzeName('王明', ds, { surnameLength: 1 });
eq(r3.wuge.layout.surnameCount, 1, '可手动指定姓字数');

/* ---- 出料（预置数据集，免 fetch） ---- */
seedJsonData('kangxi.json', ds);
const kt = await kangxiText({}, '康熙字典查字 明');
ok(kt.text && kt.text.includes('明：康熙笔画 8 画'), '查字出料含明细');
ok(kt.text.includes('部首 日') && kt.text.includes('拼音 míng'), '查字出料含部首拼音');
ok(kt.text.includes('证据档：C'), '查字出料标证据档 C');
const kt2 = await kangxiText({}, '康熙字典查字');
ok(!!kt2.prompt, '缺查字参数 → prompt');
const kt3 = await kangxiText({}, '康熙字典查字 光明');
ok(kt3.text.split('\n').filter((x) => /^[光|明].*康熙笔画/.test(x)).length === 2, '多字逐字查');

const wt = await wugeText({}, '五格 王明');
ok(wt.text && wt.text.includes('姓名：王明'), '五格出料含姓名');
ok(wt.text.includes('天格 5（土·吉）') && wt.text.includes('三才：土木水（平）'), '五格出料含五格三才');
const wt2 = await wugeText({}, '五格 欧阳修');
ok(wt2.text && wt2.text.includes('姓 欧阳 / 名 修'), '五格出料识别复姓');
const wt3 = await wugeText({}, '五格 王');
ok(!!wt3.prompt, '单字姓名 → prompt');

/* ---- 入口（analyzer） ---- */
const a1 = await analyze('查康熙字典 明');
ok(a1.type === 'results' && a1.results[0].key === 'kangxi' && a1.results[0].text.includes('康熙笔画 8 画'), 'analyzer 命中康熙查字');
ok(a1.type === 'results' && !/^查：康熙笔画/m.test(a1.results[0].text), 'analyzer 不把动词「查」当查询字');
const a2 = await analyze('排五格 王明');
ok(a2.type === 'results' && a2.results[0].key === 'wuge' && a2.results[0].text.includes('姓名：王明'), 'analyzer 命中五格且姓名正确');
ok(!a2.results.some((x) => x.key === 'kangxi'), '排五格 不误命中 kangxi');

export const passed = pass;
export const failed = fail;
export function run() { return { passed: pass, failed: fail }; }
if (fail) { console.error(`kangxi: 通过 ${pass} 项，失败 ${fail} 项`); process.exitCode = 1; }
else console.log(`kangxi: 通过 ${pass} 项，失败 0 项`);
