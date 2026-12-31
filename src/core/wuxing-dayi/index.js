/**
 * src/core/wuxing-dayi/index.js —— 五行生成数（《五行大义》）
 *
 * 规则 ID：09-wuxing-001（五行生数、成数、方位与地支）
 * 原句：《五行大义》论五行及生成数「北方亥子。水也。生数一。丑。土也。生数五。一与五相得为六。故水成数六也。
 *   东方寅卯。木也。生数三。辰。土也。生数五。三与五相得为八。故木成数八也。
 *   南方巳午。火也。生数二。未。土也。生数五。二与五相得为七。故火成数七也。
 *   西方申酉。金也。生数四。戌。土也。生数五。四与五相得为九。故金成数九也。
 *   中央戊己。土也。生数五……两五相得为十。故土成数十也。」
 * 抽取：五行各配生数/成数（水一六、火二七、木三八、金四九、土五十）、方位与地支；
 *   天干配五行（甲乙木、丙丁火、戊己土、庚辛金、壬癸水）；地支配五行（寅卯木、巳午火、申酉金、亥子水、辰戌丑未土）。
 * 证据档：B（生成数原文直证；干支配五行取通行五行大义体系，逐条可回原书）
 */
export const WUXING_SHENGCHENG = {
  水: { 生数: 1, 成数: 6, 方位: '北', 地支: '亥子', 天干: '壬癸' },
  火: { 生数: 2, 成数: 7, 方位: '南', 地支: '巳午', 天干: '丙丁' },
  木: { 生数: 3, 成数: 8, 方位: '东', 地支: '寅卯', 天干: '甲乙' },
  金: { 生数: 4, 成数: 9, 方位: '西', 地支: '申酉', 天干: '庚辛' },
  土: { 生数: 5, 成数: 10, 方位: '中', 地支: '辰戌丑未', 天干: '戊己' },
};

export const WUXING_ORDER = ['水', '火', '木', '金', '土'];
const GAN_WX = { 甲: '木', 乙: '木', 丙: '火', 丁: '火', 戊: '土', 己: '土', 庚: '金', 辛: '金', 壬: '水', 癸: '水' };
const ZHI_WX = {
  子: '水', 丑: '土', 寅: '木', 卯: '木', 辰: '土', 巳: '火',
  午: '火', 未: '土', 申: '金', 酉: '金', 戌: '土', 亥: '水',
};

/** 五行 → 生数/成数/方位/干支；未知返回 null */
export function wuxingShengChengOf(wx) {
  const v = WUXING_SHENGCHENG[wx];
  return v ? { wx, ...v } : null;
}

/** 天干 → 五行 */
export function wuxingOfGan(gan) {
  return GAN_WX[gan] || null;
}

/** 地支 → 五行 */
export function wuxingOfZhi(zhi) {
  return ZHI_WX[zhi] || null;
}

/** 干支（两字）→ { ganWx, zhiWx } */
export function wuxingOfGanzhi(gz) {
  const s = String(gz || '');
  if (s.length < 2) return null;
  return { ganWx: wuxingOfGan(s[0]), zhiWx: wuxingOfZhi(s[1]) };
}

export const wuxingDayi = {
  WUXING_SHENGCHENG, WUXING_ORDER, wuxingShengChengOf, wuxingOfGan, wuxingOfZhi, wuxingOfGanzhi,
};
