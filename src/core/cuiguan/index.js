/**
 * src/core/cuiguan/index.js —— 催官篇三吉六秀（《催官篇》）
 *
 * 规则 ID：17-cuiguan-001（三吉六秀）
 * 原句：《催官篇》「龙以二十四山分阴阳，以震庚亥为三吉，巽辛艮丙兑丁为六秀，而着其变换受穴吉凶之应。」
 * 抽取：二十四山中震、庚、亥为三吉；巽、辛、艮、丙、兑、丁为六秀；其余为常山。
 * 证据档：B（原文直列三吉六秀；只作龙位归类，不作现实吉凶建议）
 */
export const SAN_JI = ['震', '庚', '亥'];
export const LIU_XIU = ['巽', '辛', '艮', '丙', '兑', '丁'];
export const SHAN24 = ['壬', '子', '癸', '丑', '艮', '寅', '甲', '卯', '乙', '辰', '巽', '巳', '丙', '午', '丁', '未', '坤', '申', '庚', '酉', '辛', '戌', '乾', '亥', '震', '兑', '离', '坎'];

export function cuiguanOf(shan) {
  const s = String(shan || '').trim();
  if (!SHAN24.includes(s)) return null;
  const kind = SAN_JI.includes(s) ? '三吉' : LIU_XIU.includes(s) ? '六秀' : '常山';
  return { shan: s, kind, ji: kind !== '常山' };
}

export const cuiguan = { SAN_JI, LIU_XIU, SHAN24, cuiguanOf };
