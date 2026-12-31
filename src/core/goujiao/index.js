/**
 * src/core/goujiao/index.js —— 三命勾绞（《三命通会》）
 *
 * 规则 ID：103-goujiao-001（勾绞）
 * 原句：《三命通会》「阳男阴女命前三辰为勾，命后三辰为绞；阴男阳女命前三辰为绞，命后三辰为勾。」
 * 抽取：以年柱阴阳与性别定勾、绞支；只作条文索引。
 * 证据档：B（原文直列）
 */
export const YANG_GAN = ['甲', '丙', '戊', '庚', '壬'];
export const BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

export function goujiaoOf(yearGan, yearZhi, sex) {
  const g = String(yearGan || '').trim().charAt(0);
  const z = String(yearZhi || '').trim().charAt(0);
  const i = BRANCHES.indexOf(z);
  if (i < 0 || !YANG_GAN.includes(g) && !['乙', '丁', '己', '辛', '癸'].includes(g)) return null;
  const yang = YANG_GAN.includes(g);
  const male = String(sex || '').includes('男');
  const 阳男阴女 = (yang && male) || (!yang && !male);
  const plus = BRANCHES[(i + 3) % 12];
  const minus = BRANCHES[(i + 9) % 12];
  return {
    年柱: g + z,
    年阴阳: yang ? '阳' : '阴',
    性别: male ? '男' : '女',
    勾: 阳男阴女 ? plus : minus,
    绞: 阳男阴女 ? minus : plus,
  };
}
export const goujiao = { YANG_GAN, BRANCHES, goujiaoOf };
