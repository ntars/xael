/**
 * src/core/renlun/index.js —— 人伦大统赋五官六府（《人伦大统赋》）
 *
 * 规则 ID：18-renlun-001（五官六府）
 * 原句：《人伦大统赋》「五官者，一口二鼻三耳四目五人中，欲其明而端正，不宜孤露偏斜……六府者，两辅骨、两颧骨、两颐骨，欲其充实相辅，不欲枝离孤露。」
 * 抽取：五官 = 口、鼻、耳、目、人中（原文列五官并分司：眼为监察官、耳为审听官、鼻为嗅臭官、口为出纳官、人中为保寿官）；
 *   六府 = 两辅骨、两颧骨、两颐骨（三对六骨）。
 * 证据档：B（原文直列五官六府；只作部位索引，不作现实吉凶建议）
 */
export const WUGUAN = [
  { 官: '目', 名: '监察官' }, { 官: '耳', 名: '审听官' }, { 官: '鼻', 名: '嗅臭官' },
  { 官: '口', 名: '出纳官' }, { 官: '人中', 名: '保寿官' },
];
export const LIUFU = ['两辅骨', '两颧骨', '两颐骨'];

export function wuguanText() { return WUGUAN.map((x) => `${x.官}（${x.名}）`).join('、'); }
export function liufuText() { return LIUFU.join('、') + '（三对为六府）'; }

export const renlun = { WUGUAN, LIUFU, wuguanText, liufuText };
