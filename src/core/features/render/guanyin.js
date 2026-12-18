/**
 * src/core/features/render/guanyin.js —— 观音灵签百签 文本出料
 *
 * 问句可给签号（1–100，阿拉伯或中文数字，如「第12签」「第十二签」），
 * 也可给签文关键词（签名、签诗、解曰、典故）。数据按需 fetch。
 */

import { getLot, searchLots, lotHeadline } from '../../guanyin/index.js';
import { loadJsonData } from '../../common/lazy-data.js';

const STOP = [
  '观音灵签百签', '观音灵签', '观音签', '观音百签', '百签',
  '求观音灵签', '抽观音灵签', '查观音灵签', '求观音签', '抽观音签', '查观音签',
  '签号', '第', '签', '查', '看', '求', '解', '请', '的', '是',
];

/** 中文数字（1–100）转整数 */
function cnInt(s) {
  const t = String(s || '').trim();
  if (/^\d+$/.test(t)) return +t;
  const d = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
  if (t === '一百') return 100;
  if (t === '十') return 10;
  let m = t.match(/^([一二三四五六七八九])?十([一二三四五六七八九])?$/);
  if (m) return (m[1] ? d[m[1]] : 1) * 10 + (m[2] ? d[m[2]] : 0);
  if (/^[一二三四五六七八九]$/.test(t)) return d[t];
  return NaN;
}

/** 从问句抽签号：优先「第N签」，其次裸数字 1–100 */
function parseNo(text) {
  const t = String(text || '');
  // 先认显式「第 N 签」，避免功能名里的「观音灵签百签」先被「百签」截走
  let m = t.match(/第\s*([0-9]{1,3}|[一二三四五六七八九十百]{1,6})\s*签/);
  if (m) return cnInt(m[1]);
  m = t.match(/(?:^|[\s，,。])([0-9]{1,3}|[一二三四五六七八九十百]{1,6})\s*签/);
  if (m) return cnInt(m[1]);
  const tail = t.split(/\s+/).pop();
  if (/^[0-9]{1,3}$/.test(tail)) return +tail;
  return NaN;
}

/** 抽检索词（去掉触发词与签号表达） */
function parseTerm(text) {
  let t = String(text || '');
  for (const s of STOP) t = t.split(s).join(' ');
  t = t.replace(/[0-9０-９]+/g, ' ').replace(/[\u{3000}-\u{303f}\u{ff00}-\u{ffef}]/gu, ' ');
  return (t.match(/\p{Script=Han}/gu) || []).join('').trim();
}

function clip(s, n = 180) {
  const t = String(s || '').replace(/\s+/g, ' ').trim();
  return t.length > n ? t.slice(0, n) + '…' : t;
}

/**
 * 观音灵签：按签号取整签，或按关键词检索。
 * @param {object} ent
 * @param {string} text
 */
export async function guanyinText(ent, text) {
  let lots;
  try { lots = await loadJsonData('guanyin100.json'); } catch { return { prompt: '观音灵签数据未就绪（首次需联网加载），联网后再试。' }; }
  const no = parseNo(text);
  if (Number.isInteger(no) && no >= 1 && no <= 100) {
    const lot = getLot(no, lots);
    if (!lot) return { prompt: `未找到第 ${no} 签（库收 100 支，签号 1–100）。` };
    const L = [];
    L.push(`【观音灵签】${lotHeadline(lot)}`);
    L.push(`签名：${lot.name}`);
    L.push(`等第：${lot.level}（简等制：上签 / 中签 / 下签）`);
    L.push(`签诗：${(lot.poem || []).join('，')}。`);
    L.push(`解曰：${(lot.jieyue || []).join('，')}`);
    const x = Object.entries(lot.xianji || {}).map(([k, v]) => v ? `${k} ${v}` : k).join(' · ');
    if (x) L.push(`分门断语：${x}`);
    if (lot.diangu) L.push(`典故：${clip(lot.diangu, 220)}`);
    if (lot.xiangjie) L.push(`详解：${clip(lot.xiangjie, 240)}`);
    L.push('口径：库外观音灵签百签，简等制；与库内护国嘉济江东王灵签为异本，故单列不混。');
    L.push('证据档：C（民间流通签本，不换算九等制、不作预测）。');
    return { text: L.join('\n') };
  }

  const term = parseTerm(text);
  if (!term) {
    return { prompt: '请给签号（1–100，例：第12签）或签文关键词（例：钟离成道 / 姻缘）。' };
  }
  const hits = searchLots(term, lots, 5);
  const L = [];
  if (!hits.length) {
    L.push(`【观音灵签百签】在签名、签诗、解曰与典故中未检到「${term}」。`);
    L.push('可改用签号或较短关键词（如：钟离成道、姻缘、求财）；全库共 100 支，签号 1–100。');
    return { text: L.join('\n') };
  }
  L.push(`【观音灵签百签】检索「${term}」命中 ${hits.length} 支（全库 100 支）。`);
  for (const lot of hits) {
    L.push(`${lotHeadline(lot)}：${clip((lot.poem || []).join('，'), 80)}`);
  }
  L.push('口径：字面检索，不做同义替换；等第为来源本简等制（上/中/下签）。');
  L.push('证据档：C（库外民间流通签本，与库内护国嘉济江东王灵签异本）。');
  return { text: L.join('\n') };
}
