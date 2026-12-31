/**
 * src/core/yuguan/index.js —— 玉管照神五行形（《玉管照神局》）
 *
 * 规则 ID：25-yuguan-001（五行形相喜忌）
 * 原句：《玉管照神局》「金不嫌方，木不嫌瘦，水不嫌肥，火不嫌尖，土不嫌浊；似金得金刚毅深，
 *   似木得木资财阜，似水得水文章贵，似火得火兵机大，似土得土多柜库。」
 * 抽取：五行形喜忌（金方、木瘦、水肥、火尖、土浊）与相得断语五条；逐项照录。
 * 证据档：B（原文直列五行形与相得；只作形相索引，不作现实吉凶建议）
 */
export const YUGUAN_WUXING = {
  金: { 形: '方', 得: '刚毅深' },
  木: { 形: '瘦', 得: '资财阜' },
  水: { 形: '肥', 得: '文章贵' },
  火: { 形: '尖', 得: '兵机大' },
  土: { 形: '浊', 得: '多柜库' },
};

export function yuguanOf(wx) {
  const k = String(wx || '').trim().match(/[金木水火土]/)?.[0];
  return k ? { 五行: k, ...YUGUAN_WUXING[k] } : null;
}
export const yuguan = { YUGUAN_WUXING, yuguanOf };
