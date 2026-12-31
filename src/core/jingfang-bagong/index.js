/**
 * src/core/jingfang-bagong/index.js —— 京房八宫卦序与世应（《京氏易传》）
 *
 * 规则 ID：10-jingfang-001（八宫卦序）
 * 原句：《京氏易传》「凡八卦分为八宫，每宫八卦，八八六十四卦。定吉凶，配人事。」
 * 抽取：八宫各领八卦，本宫卦起，依次为一世、二世、三世、四世、五世、游魂、归魂；
 *   世爻依次在六、初、二、三、四、五、四、三爻，应爻隔二爻相对（三、四、五、六、初、二、初、六）。
 * 证据档：B（八宫结构与六十四卦名依原书；世应位置取京房八宫通例，列 B）
 */
export const BAGONG = {
  乾: ['乾', '姤', '遁', '否', '观', '剥', '晋', '大有'],
  坎: ['坎', '节', '屯', '既济', '革', '丰', '明夷', '师'],
  艮: ['艮', '贲', '大畜', '损', '睽', '履', '中孚', '渐'],
  震: ['震', '豫', '解', '恒', '升', '井', '大过', '随'],
  巽: ['巽', '小畜', '家人', '益', '无妄', '噬嗑', '颐', '蛊'],
  离: ['离', '旅', '鼎', '未济', '蒙', '涣', '讼', '同人'],
  坤: ['坤', '复', '临', '泰', '大壮', '夬', '需', '比'],
  兑: ['兑', '困', '萃', '咸', '蹇', '谦', '小过', '归妹'],
};

export const GENERATION = ['本宫', '一世', '二世', '三世', '四世', '五世', '游魂', '归魂'];
/** 八宫各世位的世爻、应爻（1 = 初爻 … 6 = 上爻） */
export const SHI_YING = [
  { 世: 6, 应: 3 }, { 世: 1, 应: 4 }, { 世: 2, 应: 5 }, { 世: 3, 应: 6 },
  { 世: 4, 应: 1 }, { 世: 5, 应: 2 }, { 世: 4, 应: 1 }, { 世: 3, 应: 6 },
];

const INDEX = (() => {
  const m = new Map();
  for (const [palace, list] of Object.entries(BAGONG)) {
    list.forEach((gua, i) => m.set(gua, { gua, palace, generation: i, generationName: GENERATION[i], ...SHI_YING[i] }));
  }
  return m;
})();

/** 卦名（短名，如乾、姤、泰）→ 八宫信息；未收返回 null */
export function bagongOf(gua) {
  return INDEX.get(String(gua || '').trim()) || null;
}

/** 某宫八世卦名列表 */
export function palaceOf(palace) {
  return BAGONG[palace] ? BAGONG[palace].slice() : null;
}

export const jingfangBagong = { BAGONG, GENERATION, SHI_YING, bagongOf, palaceOf };
