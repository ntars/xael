/**
 * src/core/nayin/index.js —— 六十甲子纳音（《五行精纪》）
 *
 * 规则 ID：32-nayin-001（六十甲子纳音）
 * 原句：《五行精纪》「甲子乙丑海中金，丙寅丁卯炉中火，戊辰己巳大林木，庚午辛未路旁土，壬申癸酉剑锋金，
 *   甲戌乙亥山头火，丙子丁丑涧下水……壬子癸丑桑柘木……」
 * 抽取：六十甲子两两一组，共三十纳音；逐组照录（底本异体字如白腊/砂中/金萡/桑拓，表内用通行写法并注明）。
 * 证据档：B（原文六十甲子纳音直列；通行写法与底本异体并存）
 */
export const NAYIN_60 = [
  '海中金', '炉中火', '大林木', '路旁土', '剑锋金', '山头火', '涧下水', '城头土', '白蜡金', '杨柳木',
  '泉中水', '屋上土', '霹雳火', '松柏木', '长流水', '沙中金', '山下火', '平地木', '壁上土', '金箔金',
  '覆灯火', '天河水', '大驿土', '钗钏金', '桑柘木', '大溪水', '沙中土', '天上火', '石榴木', '大海水',
];

const GAN = '甲乙丙丁戊己庚辛壬癸';
const ZHI = '子丑寅卯辰巳午未申酉戌亥';
const GZ = Array.from({ length: 60 }, (_, i) => GAN[i % 10] + ZHI[i % 12]);
const IDX = Object.fromEntries(GZ.map((g, i) => [g, i]));

/** 干支 → 纳音；非法返回 null */
export function nayinOf(gz) {
  const i = IDX[String(gz || '').trim()];
  if (i == null) return null;
  const pair = GZ[i - (i % 2)] + '、' + GZ[i - (i % 2) + 1];
  return { gz: GZ[i], index: i, pair, nayin: NAYIN_60[Math.floor(i / 2)] };
}

/** 六十甲子序（0=甲子）→ 纳音 */
export function nayinOfIndex(idx) {
  const i = Number(idx);
  if (!Number.isInteger(i) || i < 0 || i > 59) return null;
  return { index: i, gz: GZ[i], nayin: NAYIN_60[Math.floor(i / 2)] };
}

export const nayin = { NAYIN_60, GZ, nayinOf, nayinOfIndex };
