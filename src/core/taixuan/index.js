/**
 * src/core/taixuan/index.js —— 太玄经（方州部家 + 81 首 + 729 赞 + 三进制 + 玄九六）（§26 反推）
 *
 * 规则 ID：01-taixuan-001（方州部家结构）
 * 原句：《太玄经》「方州部家，三位疏成，陈其九九，以为数生……八十一首，岁事咸贞」
 * 抽取：方(3)×州(3)×部(3)×家(3) = 3^4 = 81 首；三进制四位编码。
 * 规则 ID：01-taixuan-002（每首九赞 = 729 赞）
 * 原句：《太玄经》每首「初一……次二……次三……上九」九赞（初一至上九），81×9 = 729 赞。
 * 抽取：每首 9 赞（初一/次二…上九），全经 81 首 × 9 赞 = 729 赞。
 * 规则 ID：01-taixuan-003（首名与起首）
 * 原句：《太玄经》八十一首首名（中、周、礥、闲、少、戾、上、干、狩、羡……勤、养）；
 *   《太玄经》太玄历「中：中孚一初，冬至气应，阳气始生」。
 * 抽取：81 首首名全表；冬至起中首，每首九赞、每赞半日（一首 4.5 日），按冬至后日数定首与赞。
 * 规则 ID：01-taixuan-004（玄九六 / 赞之昼夜）
 * 原句：《太玄经》旧注「欲识首之阴阳，从中至养以次数之，数奇为阳，数耦为阴；
 *   九赞之位于阳家则一三五七九为昼、二四六八为夜，于阴家则一三五七九为夜、二四六八为昼」。
 * 抽取：首序奇偶定首之阴阳（阳家/阴家）；赞序奇偶与首阴阳定该赞昼夜。
 * 证据档：B（太玄经方州部家与首名次数明文；起首按太玄历冬至起中，列 B）
 *
 * 口径说明（2026-12 完善）：
 *   · 首名补全 81 首（旧表只有 9 个且首名错位：第 1 首「中」误作「始」等）；
 *   · 新增 shouOfDate()：按太玄历冬至起中首、每首 4.5 日定首与赞（旧出料硬编码 2/2/1/1）；
 *   · 玄九六按旧注「数奇为阳、数耦为阴」与九赞昼夜法重写（旧代码把初一判阴、上九判阳）。
 */
import { solarToJdn } from '../calendar/julian.js';
import { solarTermsTable } from '../calendar/solar-terms.js';

/** 方州部家：3 进制 4 位 */
export const FANG_ZHOU_BU_JIA = { 方: 3, 州: 3, 部: 3, 家: 3 };
/** 81 首总数（3^4） */
export const TOTAL_SHOU = 81;
/** 每首 9 赞 */
export const CI_PER_SHOU = 9;
/** 729 赞总数 */
export const TOTAL_CI = TOTAL_SHOU * CI_PER_SHOU; // 729

/** 赞名（初一…上九） */
export const CI_NAMES = ['初一', '次二', '次三', '次四', '次五', '次六', '次七', '次八', '上九'];

/** 八十一首首名（《太玄经》首序，中首第一、养首第八十一） */
export const SHOU_NAMES = [
  '中', '周', '礥', '闲', '少', '戾', '上', '干', '狩', '羡',
  '差', '童', '增', '锐', '达', '交', '耎', '徯', '从', '进',
  '释', '格', '夷', '乐', '争', '务', '事', '更', '断', '毅',
  '装', '众', '密', '亲', '敛', '强', '睟', '盛', '居', '法',
  '应', '迎', '遇', '灶', '大', '廓', '文', '礼', '逃', '唐',
  '常', '度', '永', '昆', '减', '唫', '守', '翕', '聚', '积',
  '饰', '疑', '视', '沈', '内', '去', '晦', '瞢', '穷', '割',
  '止', '坚', '成', '阕', '失', '剧', '驯', '将', '难', '勤', '养',
];

/**
 * 方州部家四位 → 首号（三进制解码，1-81）。
 * @param {number} fang 方 1-3
 * @param {number} zhou 州 1-3
 * @param {number} bu 部 1-3
 * @param {number} jia 家 1-3
 * @returns {{idx:number, code:[number,number,number,number]}|null}
 */
export function shouIndex(fang, zhou, bu, jia) {
  const code = [fang, zhou, bu, jia];
  if (!code.every((x) => x >= 1 && x <= 3)) return null;
  let v = 0;
  for (const c of code) v = v * 3 + (c - 1);
  return { idx: v + 1, code };
}

/**
 * 定位到具体一赞（首号 + 赞次）。
 * @returns {{shouIdx:number, ciIdx:number, ciName:string, ciNo:number, total:729}|null}
 */
export function ciPosition(fang, zhou, bu, jia, ci) {
  const s = shouIndex(fang, zhou, bu, jia);
  if (!s || ci < 1 || ci > 9) return null;
  const ciNo = (s.idx - 1) * 9 + ci; // 全经第几赞（1-729）
  return { shouIdx: s.idx, ciIdx: ci, ciName: CI_NAMES[ci - 1], ciNo, total: TOTAL_CI };
}

/** 首名：1-81 → 首名 */
export function shouName(idx) {
  const i = Math.round(Number(idx));
  return (i >= 1 && i <= TOTAL_SHOU) ? SHOU_NAMES[i - 1] : null;
}

/**
 * 冬至起中首：按太玄历以冬至后日数定首与赞。
 * 一首九赞、一赞半日 → 一首 4.5 日；第 0 日为「中·初一」。
 * @param {number} y 公历年
 * @param {number} m 公历月
 * @param {number} d 公历日
 * @returns {{shouIdx:number, shouName:string, ciIdx:number, ciName:string, ciNo:number, days:number}|null}
 */
export function shouOfDate(y, m, d) {
  if (![y, m, d].every((v) => Number.isFinite(Number(v)))) return null;
  const jdn = solarToJdn(Number(y), Number(m), Number(d));
  // 冬至：本年冬至前用上一年冬至
  let ws = solarTermsTable(Number(y))['冬至'];
  let wsJdn = solarToJdn(ws.y, ws.m, ws.d);
  if (jdn < wsJdn) {
    ws = solarTermsTable(Number(y) - 1)['冬至'];
    wsJdn = solarToJdn(ws.y, ws.m, ws.d);
  }
  const days = jdn - wsJdn;
  const shouIdx = (Math.floor(days / 4.5) % TOTAL_SHOU) + 1;
  const ciIdx = Math.floor((((days % 4.5) + 4.5) % 4.5) * 2) + 1;
  return {
    shouIdx,
    shouName: SHOU_NAMES[shouIdx - 1],
    ciIdx,
    ciName: CI_NAMES[ciIdx - 1],
    ciNo: (shouIdx - 1) * 9 + ciIdx,
    days,
  };
}

/**
 * 玄九六：首之阴阳（首序奇偶）+ 九赞昼夜。
 * @param {number} ci 赞次 1-9
 * @param {number} [shouIdx] 首序 1-81（给定时按阳家/阴家判昼夜）
 * @returns {{位:string, 阴阳?:string, 首阴阳?:string, 昼夜?:string}}
 */
export function xuanLiu(ci, shouIdx) {
  const c = Math.round(Number(ci));
  if (!(c >= 1 && c <= 9)) return { 位: null };
  const 位 = CI_NAMES[c - 1];
  const odd = c % 2 === 1;
  if (shouIdx == null) return { 位, 阴阳: odd ? '阳' : '阴' };
  const shouYang = Math.round(Number(shouIdx)) % 2 === 1;
  const 昼夜 = shouYang ? (odd ? '昼' : '夜') : (odd ? '夜' : '昼');
  return { 位, 首阴阳: shouYang ? '阳' : '阴', 昼夜 };
}

export const taixuan = {
  FANG_ZHOU_BU_JIA, TOTAL_SHOU, CI_PER_SHOU, TOTAL_CI, CI_NAMES, SHOU_NAMES,
  shouIndex, ciPosition, shouName, shouOfDate, xuanLiu,
};
