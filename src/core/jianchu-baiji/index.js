/**
 * src/core/jianchu-baiji/index.js —— 玉匣建除百忌（《玉匣記》）
 *
 * 规则 ID：73-jianchu-baiji-001（十二建除日忌）
 * 原句：《玉匣記》「建宜出行，不可开仓；除可服药，针灸亦良；满可肆市，服药遭殃；平可涂泥，安机吉昌；
 *   定宜进畜，入学名扬；执可捕捉，盗贼难藏；破宜治病，必主安康；危可捕鱼，不利行船；成可入学，争讼不强；
 *   收宜纳财，却忌安葬；开可求治，针灸不祥；闭不竖造，只许安康。」
 * 抽取：十二建除日宜忌，逐项照录；只作条文索引。
 * 证据档：B（原文十二建除直列）
 */
export const JIANCHU = {
  建: '宜出行，不可开仓', 除: '可服药，针灸亦良', 满: '可肆市，服药遭殃', 平: '可涂泥，安机吉昌',
  定: '宜进畜，入学名扬', 执: '可捕捉，盗贼难藏', 破: '宜治病，必主安康', 危: '可捕鱼，不利行船',
  成: '可入学，争讼不强', 收: '宜纳财，却忌安葬', 开: '可求治，针灸不祥', 闭: '不竖造，只许安康',
};
export function jianchuBaijiOf(q) {
  const s = String(q || '').trim().charAt(0);
  return JIANCHU[s] ? { 建除: s, 宜忌: JIANCHU[s] } : null;
}
export const jianchuBaiji = { JIANCHU, jianchuBaijiOf };
