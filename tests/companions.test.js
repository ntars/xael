/**
 * tests/companions.test.js —— 511 部底本配套图示分类与纯代码 SVG 渲染
 */
import { readFileSync } from 'node:fs';
import { companionOf, COMPANION_KINDS } from '../src/core/common/companions.js';
import { companionHtml } from '../src/ui/companions.js';

const books = JSON.parse(readFileSync(new URL('../public/data/books.json', import.meta.url), 'utf8'));

let pass = 0, fail = 0;
function eq(actual, expected, label) {
  const a = typeof actual === 'object' ? JSON.stringify(actual) : String(actual);
  const e = typeof expected === 'object' ? JSON.stringify(expected) : String(expected);
  if (a === e) pass += 1;
  else { fail += 1; console.error(`✗ ${label}: 期望 ${e}，实际 ${a}`); }
}
function ok(cond, label) { if (cond) pass += 1; else { fail += 1; console.error(`✗ ${label}`); } }

eq(books.length, 511, '底本 511 部');
const descs = books.map((b) => companionOf(b));
ok(descs.every((d) => COMPANION_KINDS.includes(d.kind)), '511 部都有合法配套类别');
ok(descs.every((d) => d.label && d.glyph && d.note), '511 部都有图示标题、短词与说明');
const kinds = new Set(descs.map((d) => d.kind));
eq(kinds.size, 13, '13 类配套图示均至少覆盖一部底本');
ok(descs.every((d) => d.kind !== 'scroll' || /书|图|志|记|考|集|编|录|目|答|问|说|解|论|谱|传|碑|铭|诗|文|语|序|表|略|钞|稿|书/.test(d.glyph) || d.glyph.length > 0), '默认类均有短词');

let svgOk = true;
for (const b of books) {
  const html = companionHtml(b, companionOf(b));
  if (!html.includes('<svg') || !html.includes('comp-svg') || html.includes('<img') || html.includes('data:image')) { svgOk = false; break; }
}
ok(svgOk, '511 部配套图示全部为代码 SVG，无图片标签');
eq(companionHtml(books[0], companionOf(books[0])).includes('book-comp'), true, '配套图示带 book-comp 容器');

export const passed = pass;
export const failed = fail;
export function run() { return { passed: pass, failed: fail }; }
if (fail) { console.error(`companions: 通过 ${pass} 项，失败 ${fail} 项`); process.exitCode = 1; }
else console.log(`companions: 通过 ${pass} 项，失败 0 项`);
