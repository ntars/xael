// 三才配置（KX-03）：天格、人格、地格三者的五行组合
//
// 传统姓名学另有一张 125 组「三才配置吉凶表」，各流派版本不一。
// 本模块不冒充某一张原表，而以五行生克关系做规则推导，过程可解释、可复核；
// 若持有某流派原表，替换 gradeByScore 即可。

import { numericElement, relation, RELATION_SCORE } from './wuxing.js';

/**
 * 由天格、人格、地格的数理值求三才。
 * @param {number} tian
 * @param {number} ren
 * @param {number} di
 */
export function sancai(tian, ren, di) {
  const eTian = numericElement(tian);
  const eRen = numericElement(ren);
  const eDi = numericElement(di);

  const r1 = relation(eTian, eRen); // 天 → 人
  const r2 = relation(eRen, eDi); // 人 → 地
  const score = RELATION_SCORE[r1] + RELATION_SCORE[r2];

  return {
    elements: [eTian, eRen, eDi],
    combo: `${eTian}${eRen}${eDi}`,
    relations: { tianToRen: r1, renToDi: r2 },
    score,
    grade: gradeByScore(score),
    reason: `天格${eTian}、人格${eRen}为${r1}，人格${eRen}、地格${eDi}为${r2}`,
  };
}

/**
 * 分数映射到等级。取值范围 -4 ~ +4。
 *   相生 +2　比和 +1　受生 +1　相克 -2　受克 -1
 * 定级：两段相生或一相生一比和 → 大吉 / 吉；一克一受克（-3）→ 凶；两段皆克（-4）→ 大凶。
 * @param {number} score
 */
export function gradeByScore(score) {
  if (score >= 4) return '大吉';
  if (score >= 2) return '吉';
  if (score >= 0) return '平';
  if (score >= -3) return '凶';
  return '大凶';
}
