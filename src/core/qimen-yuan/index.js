/**
 * src/core/qimen-yuan/index.js —— 奇门三元定例（《奇门旨归》）
 *
 * 规则 ID：27-qimenyuan-001（六甲三元定例）
 * 原句：《奇门旨归》六甲三元定例「上元：甲子、乙丑、丙寅、丁卯、戊辰；中元：己巳、庚午、辛未、壬申、癸酉；
 *   下元：甲戌、乙亥、丙子、丁丑、戊寅；上元：己卯、庚辰、辛巳、壬午、癸未……」六十日周而复始。
 * 抽取：六十甲子以十五日为一块，每块前五上元、中五中元、后五下元；按日干支序取三元。
 * 证据档：B（原文逐日列三元；取六十甲子日序为结构整理）
 */
export const SANYUAN = ['上元', '中元', '下元'];

/** 六十甲子序（0=甲子）→ 三元；每 15 日一块，5 日一元 */
export function qimenYuanOf(dayIndex) {
  const idx = Number(dayIndex);
  if (!Number.isInteger(idx) || idx < 0 || idx > 59) return null;
  const block = idx % 15;
  const yuan = SANYUAN[Math.floor(block / 5)];
  return { index: idx, block, yuan };
}
export const qimenYuan = { SANYUAN, qimenYuanOf };
