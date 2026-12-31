/**
 * src/core/tanbing/index.js —— 玉匣探病与上官忌（《玉匣記》）
 *
 * 规则 ID：66-tanbing-001（四不详日 / 探病忌日）
 * 原句：《玉匣記》「上官初四不为祥，初七十六最堪伤，十九更嫌二十八，愚人不信必遭殃。」「探病忌日：壬寅壬午连庚午，甲寅乙卯己卯妨，神仙留下此六日，探人疾病替人亡。」
 * 抽取：四不详日（农历初四、初七、十六、十九、二十八）与探病六忌日干支；按农历日与日干支核对。
 * 证据档：B（原文歌诀直列）
 */
export const BUSIANG = [4, 7, 16, 19, 28];
export const TANBING = ['壬寅', '壬午', '庚午', '甲寅', '乙卯', '己卯'];

export function tanbingOf(lunarDay, dayGz) {
  const d = Number(lunarDay);
  return {
    日: d,
    日干支: String(dayGz || ''),
    四不详日: BUSIANG.includes(d),
    探病忌日: TANBING.includes(String(dayGz || '').trim()),
  };
}
export const tanbing = { BUSIANG, TANBING, tanbingOf };
