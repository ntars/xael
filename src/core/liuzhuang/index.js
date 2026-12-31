/**
 * src/core/liuzhuang/index.js —— 柳庄五行贵贱（《柳庄相法》）
 *
 * 规则 ID：47-liuzhuang-001（面部五行分属）
 * 原句：《柳庄相法》「五行乃金木水火土……左耳金星，右耳木星，额为火星，口为水星，鼻为土星。」
 *   又「五官：眉为保寿官，眼为监察官，鼻为审判官，耳为采听官，口为出纳官；六府：天仓为上二府，颧骨为中二府，地库为下二府。」
 * 抽取：面部五行部位（左耳金、右耳木、额火、口水、鼻土）与五官六府分属，逐项照录。
 * 证据档：B（原文直列五行部位与五官六府；只作条文索引）
 */
export const WUXING_PARTS = {
  左耳: '金', 右耳: '木', 额: '火', 口: '水', 鼻: '土',
};
export const WUGUAN = { 眉: '保寿官', 眼: '监察官', 鼻: '审判官', 耳: '采听官', 口: '出纳官' };
export const LIUFU = { 上二府: '天仓', 中二府: '颧骨', 下二府: '地库' };

export function liuzhuangOf(q) {
  const s = String(q || '').trim();
  if (WUXING_PARTS[s]) return { 部位: s, 五行: WUXING_PARTS[s] };
  if (WUGUAN[s]) return { 五官: s, 官: WUGUAN[s] };
  if (LIUFU[s]) return { 府: s, 部位: LIUFU[s] };
  return null;
}
export const liuzhuang = { WUXING_PARTS, WUGUAN, LIUFU, liuzhuangOf };
