/* src/ui/companions.js —— 底本配套图示：全部用 SVG/HTML 代码绘制，不加载任何图片。
 * 由 core/common/companions 的分类描述决定画哪一种；每部底本至少有一幅对应图示。 */

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
const XIU = ['角', '亢', '氐', '房', '心', '尾', '箕', '斗', '牛', '女', '虚', '危', '室', '壁', '奎', '娄', '胃', '昴', '毕', '觜', '参', '井', '鬼', '柳', '星', '张', '翼', '轸'];
const MOUNTAINS = '壬子癸丑艮寅甲卯乙辰巽巳丙午丁未坤申庚酉辛戌乾亥'.split('');
const TERMS = ['小寒', '大寒', '立春', '雨水', '惊蛰', '春分', '清明', '谷雨', '立夏', '小满', '芒种', '夏至', '小暑', '大暑', '立秋', '处暑', '白露', '秋分', '寒露', '霜降', '立冬', '小雪', '大雪', '冬至'];
const GONG9 = ['巽', '离', '坤', '震', '中', '兑', '艮', '坎', '乾'];
const TRIGRAMS = [['乾', '☰'], ['兑', '☱'], ['离', '☲',], ['震', '☳'], ['巽', '☴'], ['坎', '☵'], ['艮', '☶'], ['坤', '☷']];
const STEMS = '甲乙丙丁戊己庚辛壬癸'.split('');
const BRANCHES = '子丑寅卯辰巳午未申酉戌亥'.split('');

const svg = (vb, label, inner) => `<svg class="comp-svg" viewBox="${vb}" role="img" aria-label="${esc(label)}">${inner}</svg>`;
const txt = (x, y, s, size = 12, anchor = 'middle', extra = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="currentColor" ${extra}>${esc(s)}</text>`;
const line = (x1, y1, x2, y2, cls = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="1" ${cls}/>`;
const circle = (cx, cy, r, cls = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="currentColor" stroke-width="1" ${cls}/>`;

function talismanSvg(desc) {
  const chars = Array.from(desc.glyph || '符');
  let inner = `<rect x="14" y="14" width="212" height="492" fill="none" stroke="currentColor" stroke-width="2"/>`
    + `<rect x="22" y="22" width="196" height="476" fill="none" stroke="currentColor" stroke-width="1"/>`;
  inner += txt(120, 58, '敕令', 24);
  inner += `<path d="M60 78 Q90 68 120 78 T180 78" fill="none" stroke="currentColor" stroke-width="1.4"/>`;
  const y0 = 120;
  chars.slice(0, 4).forEach((c, i) => { inner += txt(120, y0 + i * 66, c, 48); });
  inner += `<path d="M52 104 Q38 170 52 236 Q66 302 52 368 Q38 410 52 448" fill="none" stroke="currentColor" stroke-width="1.2"/>`;
  inner += `<path d="M188 104 Q202 170 188 236 Q174 302 188 368 Q202 410 188 448" fill="none" stroke="currentColor" stroke-width="1.2"/>`;
  inner += `<rect x="92" y="438" width="56" height="56" fill="none" stroke="currentColor" stroke-width="2"/>`;
  inner += txt(120, 474, '印', 24);
  return svg('0 0 240 520', `符式：${desc.glyph}`, inner);
}

function ritualSvg(desc) {
  let inner = circle(180, 180, 164) + circle(180, 180, 126) + circle(180, 180, 70);
  const pts = [];
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 - 90) * Math.PI / 180;
    const x = 180 + 140 * Math.cos(a), y = 180 + 140 * Math.sin(a);
    pts.push([x, y]);
    inner += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="none" stroke="currentColor" stroke-width="1.2"/>`;
    inner += `<path d="M${x.toFixed(1)} ${(y - 12).toFixed(1)} L${(x - 4).toFixed(1)} ${(y - 20).toFixed(1)} M${x.toFixed(1)} ${(y - 12).toFixed(1)} L${(x + 4).toFixed(1)} ${(y - 20).toFixed(1)}" stroke="currentColor" stroke-width="1"/>`;
    inner += txt(180 + 112 * Math.cos(a), 180 + 112 * Math.sin(a) + 4, ZHI[i], 11);
  }
  inner += `<rect x="142" y="142" width="76" height="76" fill="none" stroke="currentColor" stroke-width="1.4"/>`;
  inner += txt(180, 174, (desc.glyph || '坛').slice(0, 2), 18);
  inner += txt(180, 198, '坛', 13);
  for (const [x, y] of pts.slice(0, 4)) inner += line(180, 180, x, y, 'opacity=".35"');
  return svg('0 0 360 360', `坛场：${desc.glyph}`, inner);
}

function zhenfuGridSvg(desc) {
  let inner = `<rect x="12" y="12" width="416" height="336" fill="none" stroke="currentColor" stroke-width="1" opacity=".4"/>`;
  for (let i = 0; i < 72; i++) {
    const c = i % 9, r = Math.floor(i / 9);
    const x = 22 + c * 45, y = 26 + r * 41;
    inner += `<rect x="${x}" y="${y}" width="36" height="32" fill="none" stroke="currentColor" stroke-width="1"/>`;
    inner += `<path d="M${x + 6} ${y + 6} Q${x + 18} ${y + 2} ${x + 30} ${y + 8} M${x + 9} ${y + 13} Q${x + 18} ${y + 9} ${x + 28} ${y + 15} M${x + 18} ${y + 4} L${x + 18} ${y + 27} M${x + 12} ${y + 22} Q${x + 18} ${y + 28} ${x + 25} ${y + 20}" fill="none" stroke="currentColor" stroke-width="1"/>`;
    inner += txt(x + 32, y + 30, String(i + 1), 5, 'end', 'opacity=".6"');
  }
  inner += txt(220, 348, '太上秘法镇宅灵符 · 七十二道', 10, 'middle', 'opacity=".7"');
  return svg('0 0 440 360', `镇宅灵符七十二道：${desc.glyph}`, inner);
}

function hexagramSvg(desc) {
  let inner = '';
  let idx = 0;
  const order = ['乾', '兑', '离', '震', '巽', '坎', '艮', '坤'];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const ox = 36 + c * 47, oy = 44 + r * 47;
    const lines = { 乾: [1, 1, 1], 兑: [1, 1, 0], 离: [1, 0, 1], 震: [1, 0, 0], 巽: [0, 1, 1], 坎: [0, 1, 0], 艮: [0, 0, 1], 坤: [0, 0, 0] };
    const lo = lines[order[r]], up = lines[order[c]];
    for (let k = 0; k < 6; k++) {
      const y = oy + k * 5;
      const bit = k < 3 ? lo[k] : up[k - 3];
      if (bit) inner += `<rect x="${ox}" y="${y}" width="28" height="2" fill="currentColor"/>`;
      else { inner += `<rect x="${ox}" y="${y}" width="12" height="2" fill="currentColor"/>`; inner += `<rect x="${ox + 16}" y="${y}" width="12" height="2" fill="currentColor"/>`; }
    }
    inner += txt(ox + 14, oy + 39, order[r] + order[c], 8, 'middle', 'opacity=".55"');
    idx++;
  }
  inner += txt(220, 18, desc.glyph || '六十四卦', 13);
  inner += `<rect x="22" y="22" width="396" height="396" fill="none" stroke="currentColor" stroke-width="1" opacity=".35"/>`;
  return svg('0 0 440 440', `六十四卦：${desc.glyph}`, inner);
}

function starSvg(desc) {
  let inner = circle(210, 210, 186) + circle(210, 210, 154) + circle(210, 210, 92);
  for (let i = 0; i < 28; i++) {
    const a = (i * 360 / 28 - 90) * Math.PI / 180;
    const x1 = 210 + 154 * Math.cos(a), y1 = 210 + 154 * Math.sin(a);
    const x2 = 210 + 186 * Math.cos(a), y2 = 210 + 186 * Math.sin(a);
    inner += line(x1.toFixed(1), y1.toFixed(1), x2.toFixed(1), y2.toFixed(1));
    inner += txt((210 + 169 * Math.cos(a)).toFixed(1), (210 + 169 * Math.sin(a) + 4).toFixed(1), XIU[i], 10);
  }
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 - 90) * Math.PI / 180;
    inner += txt((210 + 116 * Math.cos(a)).toFixed(1), (210 + 116 * Math.sin(a) + 4).toFixed(1), ZHI[i], 12);
  }
  const dipper = [[150, 110], [175, 125], [200, 122], [220, 140], [245, 150], [270, 165], [285, 195]];
  inner += `<polyline points="${dipper.map((p) => p.join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="1.2"/>`;
  for (const [x, y] of dipper) inner += `<circle cx="${x}" cy="${y}" r="3.5" fill="currentColor"/>`;
  inner += txt(210, 205, desc.glyph || '星', 18);
  inner += txt(210, 230, '周天星宿', 11);
  return svg('0 0 420 420', `星盘：${desc.glyph}`, inner);
}

function compassSvg(desc) {
  let inner = circle(210, 210, 190) + circle(210, 210, 156) + circle(210, 210, 122) + circle(210, 210, 86);
  for (let i = 0; i < 24; i++) {
    const a = (i * 15 - 90) * Math.PI / 180;
    inner += line((210 + 122 * Math.cos(a)).toFixed(1), (210 + 122 * Math.sin(a)).toFixed(1), (210 + 190 * Math.cos(a)).toFixed(1), (210 + 190 * Math.sin(a)).toFixed(1));
    inner += txt((210 + 170 * Math.cos(a)).toFixed(1), (210 + 170 * Math.sin(a) + 4).toFixed(1), MOUNTAINS[i], 11);
  }
  for (let i = 0; i < 8; i++) {
    const a = (i * 45 - 90) * Math.PI / 180;
    inner += txt((210 + 102 * Math.cos(a)).toFixed(1), (210 + 102 * Math.sin(a) + 5).toFixed(1), TRIGRAMS[i][0], 14);
  }
  inner += txt(210, 204, '罗经', 18) + txt(210, 228, desc.glyph || '', 11);
  return svg('0 0 420 420', `罗盘：${desc.glyph}`, inner);
}

function faceSvg(desc) {
  let inner = `<path d="M180 34 C 106 34 78 112 84 196 C 90 282 124 356 180 382 C 236 356 270 282 276 196 C 282 112 254 34 180 34 Z" fill="none" stroke="currentColor" stroke-width="1.4"/>`;
  inner += line(180, 44, 180, 370, 'opacity=".35"');
  inner += line(86, 142, 274, 142, 'opacity=".45"') + line(96, 250, 264, 250, 'opacity=".45"');
  inner += `<path d="M108 152 Q135 138 160 152 M200 152 Q225 138 252 152" fill="none" stroke="currentColor" stroke-width="1.4"/>`;
  inner += `<ellipse cx="134" cy="176" rx="18" ry="9" fill="none" stroke="currentColor"/><ellipse cx="226" cy="176" rx="18" ry="9" fill="none" stroke="currentColor"/>`;
  inner += `<path d="M180 176 L168 238 Q180 250 192 238 Z" fill="none" stroke="currentColor"/>`;
  inner += `<path d="M148 304 Q180 318 212 304 Q180 330 148 304 Z" fill="none" stroke="currentColor"/>`;
  inner += txt(64, 112, '上停', 11) + txt(64, 208, '中停', 11) + txt(64, 300, '下停', 11);
  inner += txt(300, 166, '耳', 11) + txt(300, 236, '鼻', 11) + txt(300, 306, '口', 11);
  inner += txt(180, 26, desc.glyph || '相', 13);
  return svg('0 0 360 420', `面相：${desc.glyph}`, inner);
}

function palmSvg(desc) {
  let inner = `<path d="M128 382 L112 280 C 78 252 64 196 76 132 C 84 104 104 104 108 134 L 116 196 L 116 62 C 116 36 146 36 146 62 L 146 184 L 156 48 C 158 20 190 20 190 48 L 190 184 L 204 66 C 208 40 238 40 238 66 L 232 198 L 246 124 C 252 98 274 104 270 136 L 256 250 C 250 314 232 350 222 382 Z" fill="none" stroke="currentColor" stroke-width="1.4"/>`;
  inner += `<path d="M122 246 Q168 224 236 244 M116 280 Q170 262 238 282 M120 312 Q168 300 228 314" fill="none" stroke="currentColor" stroke-width="1" opacity=".7"/>`;
  const zones = [['乾', 232, 214], ['兑', 248, 250], ['离', 204, 174], ['震', 152, 164], ['巽', 126, 222], ['坎', 128, 280], ['艮', 154, 330], ['坤', 220, 328]];
  for (const [n, x, y] of zones) inner += txt(x, y, n, 12);
  inner += txt(180, 404, `掌纹：${desc.glyph || '掌'}`, 12);
  return svg('0 0 340 420', `掌纹：${desc.glyph}`, inner);
}

function pillarsSvg(desc) {
  let inner = '';
  const xs = [34, 128, 222, 316];
  const heads = ['年柱', '月柱', '日柱', '时柱'];
  for (let i = 0; i < 4; i++) {
    inner += `<rect x="${xs[i]}" y="34" width="78" height="196" fill="none" stroke="currentColor" stroke-width="1.2"/>`;
    inner += txt(xs[i] + 39, 58, heads[i], 13);
    inner += line(xs[i], 74, xs[i] + 78, 74) + line(xs[i], 136, xs[i] + 78, 136) + line(xs[i], 190, xs[i] + 78, 190);
    inner += txt(xs[i] + 39, 110, STEMS[(i * 2) % 10], 24);
    inner += txt(xs[i] + 39, 166, BRANCHES[(i * 3) % 12], 24);
    inner += txt(xs[i] + 39, 214, '藏干', 10);
  }
  inner += txt(214, 260, desc.glyph || '四柱', 14);
  return svg('0 0 430 290', `四柱：${desc.glyph}`, inner);
}

function ninePalaceSvg(desc) {
  let inner = '';
  const labels = [['巽', '4'], ['离', '9'], ['坤', '2'], ['震', '3'], ['中', '5'], ['兑', '7'], ['艮', '8'], ['坎', '1'], ['乾', '6']];
  for (let i = 0; i < 9; i++) {
    const x = 30 + (i % 3) * 102, y = 30 + Math.floor(i / 3) * 102;
    inner += `<rect x="${x}" y="${y}" width="102" height="102" fill="none" stroke="currentColor" stroke-width="1"/>`;
    inner += txt(x + 51, y + 42, labels[i][0], 24) + txt(x + 51, y + 74, labels[i][1], 13);
  }
  inner += txt(180, 20, desc.glyph || '九宫', 13);
  return svg('0 0 360 360', `九宫：${desc.glyph}`, inner);
}

function calendarSvg(desc) {
  let inner = circle(210, 210, 188) + circle(210, 210, 146) + circle(210, 210, 88);
  for (let i = 0; i < 24; i++) {
    const a = (i * 15 - 90) * Math.PI / 180;
    inner += line((210 + 146 * Math.cos(a)).toFixed(1), (210 + 146 * Math.sin(a)).toFixed(1), (210 + 188 * Math.cos(a)).toFixed(1), (210 + 188 * Math.sin(a)).toFixed(1));
    inner += txt((210 + 168 * Math.cos(a)).toFixed(1), (210 + 168 * Math.sin(a) + 4).toFixed(1), TERMS[i], 9);
  }
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 - 90) * Math.PI / 180;
    inner += txt((210 + 116 * Math.cos(a)).toFixed(1), (210 + 116 * Math.sin(a) + 4).toFixed(1), ZHI[i], 12);
  }
  inner += txt(210, 205, desc.glyph || '历', 16);
  return svg('0 0 420 420', `历法：${desc.glyph}`, inner);
}

function alchemySvg(desc) {
  let inner = circle(180, 180, 160) + circle(180, 180, 122);
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 - 90) * Math.PI / 180;
    inner += txt((180 + 141 * Math.cos(a)).toFixed(1), (180 + 141 * Math.sin(a) + 4).toFixed(1), ZHI[i], 12);
  }
  inner += `<path d="M130 156 Q180 128 230 156 L220 224 Q180 250 140 224 Z" fill="none" stroke="currentColor" stroke-width="1.4"/>`;
  inner += `<path d="M148 224 L138 260 M212 224 L222 260" stroke="currentColor" stroke-width="1.4"/>`;
  inner += `<path d="M180 128 Q164 108 180 88 Q196 108 180 128" fill="none" stroke="currentColor" stroke-width="1.2"/>`;
  inner += txt(180, 190, '炉', 20) + txt(180, 286, desc.glyph || '丹道', 12);
  return svg('0 0 360 360', `丹道：${desc.glyph}`, inner);
}

function scriptureSvg(desc) {
  let inner = `<rect x="28" y="24" width="364" height="252" fill="none" stroke="currentColor" stroke-width="1.4"/>`;
  inner += `<rect x="38" y="34" width="344" height="232" fill="none" stroke="currentColor" stroke-width="1"/>`;
  for (let i = 0; i < 9; i++) inner += line(62 + i * 34, 48, 62 + i * 34, 248, 'opacity=".25"');
  inner += txt(374, 66, desc.glyph || '经', 24, 'end');
  inner += `<rect x="318" y="210" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.2"/>`;
  inner += txt(335, 234, '经', 14);
  for (let i = 0; i < 6; i++) inner += line(56, 72 + i * 28, 286 - (i % 3) * 36, 72 + i * 28, 'opacity=".45"');
  return svg('0 0 420 300', `经卷：${desc.glyph}`, inner);
}

function scrollSvg(desc) {
  let inner = `<rect x="32" y="26" width="356" height="248" fill="none" stroke="currentColor" stroke-width="1.4"/>`;
  inner += `<rect x="44" y="38" width="332" height="224" fill="none" stroke="currentColor" stroke-width="1"/>`;
  inner += `<path d="M54 46 H366 M54 254 H366" stroke="currentColor" stroke-width="1" opacity=".35"/>`;
  inner += txt(356, 86, desc.glyph || '书', 26, 'end');
  for (let i = 0; i < 5; i++) inner += line(62, 100 + i * 28, 260 - (i % 2) * 44, 100 + i * 28, 'opacity=".5"');
  inner += `<rect x="300" y="200" width="38" height="38" fill="none" stroke="currentColor" stroke-width="1.2"/>`;
  inner += txt(319, 226, '书', 15);
  return svg('0 0 420 300', `书影：${desc.glyph}`, inner);
}

const DRAW = {
  talisman: talismanSvg, ritual: ritualSvg, hexagram: hexagramSvg, star: starSvg, compass: compassSvg,
  face: faceSvg, palm: palmSvg, pillars: pillarsSvg, 'nine-palace': ninePalaceSvg,
  calendar: calendarSvg, alchemy: alchemySvg, scripture: scriptureSvg, scroll: scrollSvg,
};

/** 生成某部底本的配套图示 HTML（纯代码 SVG） */
export function companionHtml(book, desc) {
  const d = desc || { kind: 'scroll', label: '文献书影', glyph: book && book.title, note: '按书名与著录以代码绘文献书影。' };
  const draw = book && book.id === 'b260' ? zhenfuGridSvg : (DRAW[d.kind] || scrollSvg);
  return `<section class="sec book-comp" id="book-comp">
    <h2 class="sec-h">配套图示 · 《${esc((book && book.title) || '文献')}》${esc(d.label || '文献书影')}</h2>
    <div class="comp-wrap">${draw(d)}</div>
    <p class="hint">${esc(d.note || '')}（图示由 SVG 代码实时绘制，不含图片。）</p>
    ${Array.isArray(d.terms) && d.terms.length ? `<p class="hint comp-terms">书内用语：${esc(d.terms.join(' · '))}</p>` : ''}
  </section>`;
}

export const companionKinds = Object.keys(DRAW);
