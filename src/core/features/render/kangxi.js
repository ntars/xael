/**
 * src/core/features/render/kangxi.js —— 康熙字典查字 / 五格剖象姓名 文本出料
 *
 * 出料只读 birthPack 之外的第二参数（问句）取查询目标；数据集按需 fetch，
 * 不把 2.6 MB 字典打进算法台文本包。内核规则见 src/core/kangxi/index.js。
 */

import { strokeOf, shuli, analyzeName, explain } from '../../kangxi/index.js';
import { loadJsonData } from '../../common/lazy-data.js';

/** 问句里不属于查询目标的固定词（长词优先） */
const STOP = [
  '康熙字典查字', '五格剖象姓名', '排五格剖象姓名', '排五格', '查五格', '看五格', '算五格',
  '查康熙字典', '看康熙字典', '查康熙笔画', '查部首笔画', '查繁体拼音',
  '康熙字典', '康熙笔画', '五格剖象', '三才配置', '81数理', '81 数理', '数理',
  '姓名学', '五格', '三才', '复姓', '姓名', '名字', '查字', '查询', '查看',
  '是多少', '多少画', '几画', '多少', '什么', '怎么', '如何', '帮我', '请问', '请',
  '的', '是',
];

/** 从问句抽出查询用的汉字串（去掉触发词、数字、标点与固定问法） */
function extractTerm(text, extraStops = []) {
  let t = String(text || '');
  for (const s of [...extraStops].sort((a, b) => b.length - a.length).concat(STOP)) {
    t = t.split(s).join(' ');
  }
  t = t.replace(/[0-9０-９]+/g, ' ').replace(/[\u{3000}-\u{303f}\u{ff00}-\u{ffef}]/gu, ' ');
  return (t.match(/\p{Script=Han}/gu) || []).join('').trim();
}

/** 取康熙字典数据集（缓存；失败时抛错由调用层转 FAIL_NOTE） */
async function dataset() {
  const ds = await loadJsonData('kangxi.json');
  return ds;
}

function charLine(row) {
  if (!row.found) return `${row.char}：数据集未收（不在 102999 字范围内，未作推算）`;
  const s = row.strokes;
  const sl = shuli(s);
  return `${row.char}：康熙笔画 ${s} 画｜数理 ${s}（${sl.element}·${sl.level}）｜部首 ${row.radicalChar}（第 ${row.radical} 部）`
    + `｜部外 ${row.extra} 画｜繁体 ${row.traditional || '同简体'}｜拼音 ${row.pinyin || '—'}`;
}

/**
 * 康熙字典查字（按字符逐一出笔画、部首、繁体、拼音）。
 * @param {object} ent birthPack（本功能不用生辰）
 * @param {string} text 功能名 + 问句参数
 */
export async function kangxiText(ent, text) {
  const term = extractTerm(text);
  if (!term) {
    return { prompt: '请给要查的字（例：明，或「光明」逐字查）；康熙笔画按 214 部首笔画 + 部外笔画计。' };
  }
  const chars = Array.from(term).slice(0, 12);
  let ds;
  try { ds = await dataset(); } catch { return { prompt: '康熙字典数据未就绪（首次需联网加载），联网后再试。' }; }
  const L = [];
  L.push('【康熙字典查字】按 214 部首检字，逐字列康熙笔画、部首、部外笔画、繁体与拼音。');
  L.push(`库收 ${Object.keys(ds).length} 字；本次查 ${chars.length} 字${Array.from(term).length > 12 ? '（仅取前 12 字）' : ''}。`);
  for (const ch of chars) L.push(charLine(strokeOf(ch, ds)));
  L.push('口径：康熙笔画 = 部首的康熙笔画 + 部外笔画（库外 康熙字典 部首检字体例）；'
    + '数据按 Unicode Unihan kRSUnicode 复原并与 MIT 源表交叉复核，19 / 19 站点样本命中。');
  L.push('证据档：C（库内 511 部底本未收 康熙字典 全文，笔画数据属库外公开数据集）。');
  return { text: L.join('\n') };
}

/**
 * 五格剖象姓名：康熙笔画 → 五格 → 三才 → 81 数理 → 结论。
 * @param {object} ent
 * @param {string} text
 */
export async function wugeText(ent, text) {
  const forceCompound = /复姓/.test(String(text || ''));
  const term = extractTerm(text);
  if (Array.from(term).length < 2) {
    return { prompt: '请给姓名（两字以上，例：王明 / 欧阳修）；五格按康熙笔画计算，复姓可在问句里加「复姓」二字。' };
  }
  let ds;
  try { ds = await dataset(); } catch { return { prompt: '康熙字典数据未就绪（首次需联网加载），联网后再试。' }; }
  let r;
  try {
    r = analyzeName(term, ds, forceCompound ? { surnameLength: 2 } : {});
  } catch (e) {
    return { prompt: String(e.message || e) + '；请检查姓名用字是否都在康熙字典数据集内。' };
  }
  const L = [];
  L.push('【五格剖象】依康熙笔画立天、人、地、外、总五格，配三才五行与 81 数理。');
  L.push(...explain(r));
  L.push('口径：五格取姓和加单姓 1、名和加单名 1，外格 = 总格 − 人格 + 单名 1 + 单姓 1；'
    + '三才由天/人/地三格尾数五行按生克计分推导（不冒充 125 组原表）；81 数理过 81 减 80。');
  L.push('证据档：C（五格、三才、81 数理皆近世通行姓名学；康熙笔画取库外字典口径）。');
  return { text: L.join('\n') };
}
