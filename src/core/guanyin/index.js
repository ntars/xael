/**
 * src/core/guanyin/index.js —— 观音灵签百签（签号索引 · 签文检索）
 *
 * 规则 ID：GY-01 百签索引；GY-02 签名签诗检索
 * 原句（库外 观音灵签 第一签 钟离成道）：「开天辟地做良缘，吉日良时万物全；若得此签非小可，
 *   人行忠正帝王宣」。全签一百支，签号 1–100，签等为上签 / 中签 / 下签（简等制）。
 * 抽取：
 *   · 数据字段：no 签号｜name 签名（典故）｜level 等级｜poem 签诗四句｜jieyue 解曰｜
 *     xianji 分门断语｜diangu 典故｜xiangjie 详解。
 *   · getLot(n, lots) 按签号取整签；searchLots(q, lots) 在签名、签诗、解曰、分门断语、典故与详解中做字面检索。
 *   · 等第只用来源本的简等制（上/中/下签），不换算为九等制；与库内护国嘉济江东王灵签
 *     不是同一签系，故本模块独立成项，不混入签占诸葛神数。
 * 证据档：C（库外民间流通签本，异本；历史来源见仓库 THIRD-PARTY.md）
 *
 * 数据集：data/lots100.json（100 支，浏览器按需 fetch，不随首屏打包）。
 */

/**
 * 按签号取签（1–100）。
 * @param {number|string} n
 * @param {object[]} lots data/lots100.json
 * @returns {object|null}
 */
export function getLot(n, lots) {
  const no = typeof n === 'number' ? n : parseInt(String(n).trim(), 10);
  if (!Number.isInteger(no) || no < 1 || no > 100) return null;
  return (lots || []).find((x) => x.no === no) || null;
}

/**
 * 字面检索：签名、签诗、解曰、分门断语、典故、详解。
 * @param {string} q
 * @param {object[]} lots
 * @param {number} [limit]
 * @returns {object[]}
 */
export function searchLots(q, lots, limit = 8) {
  const s = String(q || '').trim();
  if (!s) return [];
  const out = [];
  for (const lot of lots || []) {
    const hay = [
      lot.name, (lot.poem || []).join(''), (lot.jieyue || []).join(''),
      Object.values(lot.xianji || {}).join(' '), lot.diangu, lot.xiangjie,
    ].join('\n');
    if (hay.includes(s)) out.push(lot);
    if (out.length >= limit) break;
  }
  return out;
}

/** 某支签的简明日签行，供出料层拼文本 */
export function lotHeadline(lot) {
  return `第${lot.no}签 · ${lot.name}（${lot.level}）`;
}

export function createGuanyinLib(lots) {
  return {
    lots,
    getLot: (n) => getLot(n, lots),
    searchLots: (q, limit) => searchLots(q, lots, limit),
    lotHeadline,
  };
}

export const guanyin = { getLot, searchLots, lotHeadline, createGuanyinLib };
