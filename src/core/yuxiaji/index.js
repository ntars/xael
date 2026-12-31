/**
 * src/core/yuxiaji/index.js —— 玉匣記日辰（十恶大败 / 十恶日 / 伏断日）
 *
 * 规则 ID：16-yuxiaji-001（十恶大败日）
 * 原句：《玉匣記》「甲己年三月戊戌，七月癸亥，十月丙申，十二月丁亥；乙庚年四月壬申，九月乙巳；
 *   丙辛年三月辛巳，九月庚辰，十月甲辰；戊癸年六月己丑。丁壬年不忌。此是年干大败。」
 * 规则 ID：16-yuxiaji-002（十恶日歌诀）
 * 原句：《玉匣記》「甲辰乙巳与壬申，丙申丁亥及庚辰，戊戌癸亥加辛巳，己丑都来十位神。」
 * 规则 ID：16-yuxiaji-003（伏断日）
 * 原句：《玉匣記》「子日虚星，丑日斗星，寅日室星，卯日女星，辰日箕星，巳日房星，
 *   午日角星，未日张星，申日鬼星，酉日觜星，戌日胃星，亥日壁星。」
 * 证据档：B（原书逐条列年干/月/日与日支星，照录不改）
 */
export const SHI_E_DA_BAI = {
  甲己: [['三月', '戊戌'], ['七月', '癸亥'], ['十月', '丙申'], ['十二月', '丁亥']],
  乙庚: [['四月', '壬申'], ['九月', '乙巳']],
  丙辛: [['三月', '辛巳'], ['九月', '庚辰'], ['十月', '甲辰']],
  戊癸: [['六月', '己丑']],
  丁壬: [],
};
export const SHI_E_RI = ['甲辰', '乙巳', '壬申', '丙申', '丁亥', '庚辰', '戊戌', '癸亥', '辛巳', '己丑'];
export const FU_DUAN = {
  子: '虚星', 丑: '斗星', 寅: '室星', 卯: '女星', 辰: '箕星', 巳: '房星',
  午: '角星', 未: '张星', 申: '鬼星', 酉: '觜星', 戌: '胃星', 亥: '壁星',
};

/** 年干与农历月、日干支 → 是否十恶大败日 */
export function shiEDaBaiOf(yearGan, lunarMonth, dayGz) {
  const group = Object.keys(SHI_E_DA_BAI).find((g) => g.includes(yearGan));
  if (!group) return { group: null, hit: false };
  const hits = SHI_E_DA_BAI[group].filter(([m, gz]) => {
    const num = ['', '正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'][lunarMonth];
    return m.includes(num) && gz === dayGz;
  });
  return { group, hit: hits.length > 0, hits };
}

/** 日干支是否十恶日 */
export function shiERiOf(dayGz) {
  return SHI_E_RI.includes(String(dayGz || '').trim());
}

/** 日支 → 伏断星 */
export function fuduanOf(dayZhi) {
  return FU_DUAN[String(dayZhi || '').trim()] || null;
}

/** 金符经九星：四孟起妖星、四仲起惑星、四季起禾刀，逐日顺行 */
export const JINFU_STARS = ['妖星', '惑星', '禾刀', '煞贡', '直星', '蔔木', '角己', '人专', '立早'];
export const JINFU_JI = ['煞贡', '直星', '人专'];

/** 农历月与日序（0=甲子）→ 金符经九星 */
export function jinFuJingOf(lunarMonth, dayIndex) {
  const m = Number(lunarMonth), d = Number(dayIndex);
  if (!Number.isInteger(m) || m < 1 || m > 12 || !Number.isInteger(d)) return null;
  const cat = m % 3 === 1 ? 0 : m % 3 === 2 ? 1 : 2;
  const star = JINFU_STARS[(cat + d) % 9];
  return { monthCat: ['四孟', '四仲', '四季'][cat], star, ji: JINFU_JI.includes(star) };
}

export const yuxiaji = { SHI_E_DA_BAI, SHI_E_RI, FU_DUAN, JINFU_STARS, JINFU_JI, shiEDaBaiOf, shiERiOf, fuduanOf, jinFuJingOf };
