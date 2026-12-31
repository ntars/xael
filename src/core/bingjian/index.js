/**
 * src/core/bingjian/index.js —— 冰鉴五行形相顺逆合（《冰鉴》）
 *
 * 规则 ID：12-bingjian-001（五行形相合）
 * 原句：《冰鉴》第二刚柔「五行有合法，木合火，水合木，此顺而合。顺者多富，即贵亦在浮沉之间。
 *   金与火仇，有时合火，推之水土者皆然，此逆而合者，其贵非常。然所谓逆合者，金形带火则然，
 *   火形带金，则三十死矣；水形带土则然，土形带水，则孤寡终老矣；木形带金则然，金形带木，则刀剑随身矣。」
 * 抽取：主形带客形 → 顺合（木带火、水带木，主多富）、逆合（金带火、水带土、木带金，主贵非常）、
 *   逆合反例（火带金、土带水、金带木，主凶）；其余为杂格。
 * 证据档：B（原文直证；只列原文所举，不推广未言组合）
 */
export const HE_RULES = [
  { main: '木', guest: '火', type: '顺合', verdict: '顺而合，多富，贵亦在浮沉之间' },
  { main: '水', guest: '木', type: '顺合', verdict: '顺而合，多富，贵亦在浮沉之间' },
  { main: '金', guest: '火', type: '逆合', verdict: '逆而合，其贵非常' },
  { main: '水', guest: '土', type: '逆合', verdict: '逆而合，其贵非常' },
  { main: '木', guest: '金', type: '逆合', verdict: '逆而合，其贵非常' },
  { main: '火', guest: '金', type: '逆合反例', verdict: '火形带金，则三十死矣' },
  { main: '土', guest: '水', type: '逆合反例', verdict: '土形带水，则孤寡终老矣' },
  { main: '金', guest: '木', type: '逆合反例', verdict: '金形带木，则刀剑随身矣' },
];

const TABLE = new Map(HE_RULES.map((r) => [r.main + r.guest, r]));

/** 主形带客形 → 规则；原文未列返回杂格 */
export function bingjianHe(main, guest) {
  const r = TABLE.get(main + guest);
  if (r) return { ...r };
  return { main, guest, type: '杂格', verdict: '原文未列，不入文人正论' };
}

/** 五行名称归一（支持「金形」「火形」「金」） */
export function wxOf(s) {
  const m = String(s || '').match(/[木火土金水]/);
  return m ? m[0] : null;
}

export const bingjian = { HE_RULES, bingjianHe, wxOf };
