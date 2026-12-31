/**
 * src/core/nvshi/index.js —— 公笃女相十贵十夭十贱（《公笃相法》）
 *
 * 规则 ID：109-nvshi-001（女有十贵 / 十夭 / 十贱）
 * 原句：《公笃相法》「女有十贵：威严持重、眉长清秀、音清语和、目清神聚、项长相配、肩厚而平、唇仰厚红、汗香骨匀、血足发长、齿齐如玉。女有十夭：器量狭小、多病死……女有十贱：神丽流光……口反声破。」
 * 抽取：十贵、十夭、十贱逐项照录；只作条文索引。
 * 证据档：B（原文直列）
 */
export const NV_GUI = ['威严持重', '眉长清秀', '音清语和', '目清神聚', '项长相配', '肩厚而平', '唇仰厚红', '汗香骨匀', '血足发长', '齿齐如玉'];
export const NV_YAO = ['器量狭小，多病死', '绝顶聪明，弱病死', '目圆浮白，忧凶死', '神露赤缕，凶死', '面皮绷紧，夭亡', '青淡无血，气死', '肉流骨少，贫贱死', '唇缩青暗，沉病死', '肩尖上耸，悲伤死', '言短眉绉，内因病死'];
export const NV_JIAN = ['神丽流光', '多言多笑', '肩削下坠', '肉多而流', '肉滑而冷', '眉坠无尾', '发粗浓重', '阴腋无毛', '目醉神昏', '口反声破'];

export function nvshiOf(q) {
  const s = String(q || '').trim();
  if (s.includes('十贵') || s.includes('贵')) return { 类: '十贵', 条: NV_GUI };
  if (s.includes('十夭') || s.includes('夭')) return { 类: '十夭', 条: NV_YAO };
  if (s.includes('十贱') || s.includes('贱')) return { 类: '十贱', 条: NV_JIAN };
  return null;
}
export const nvshi = { NV_GUI, NV_YAO, NV_JIAN, nvshiOf };
