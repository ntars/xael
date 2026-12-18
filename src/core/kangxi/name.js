// 整名分析：康熙笔画 → 五格 → 三才 → 结论

import { strokesOf } from './strokes.js';
import { computeWuge } from './wuge.js';
import { sancai } from './sancai.js';
import { COMPOUND_SURNAMES } from './data/compoundSurnames.js';

/**
 * 分析一个姓名。
 * @param {string} fullName 姓名，2 字以上
 * @param {object} dataset kangxi.json 载入的字典
 * @param {object} [options]
 * @param {number} [options.surnameLength] 指定姓的字数，不填则自动判断
 * @returns {object} 完整分析结果
 */
export function analyzeName(fullName, dataset, options = {}) {
  const chars = Array.from(String(fullName).replace(/\s/g, ''));
  if (chars.length < 2) {
    throw new Error('姓名至少两个字');
  }

  const surnameLength = options.surnameLength || detectSurnameLength(chars);
  const surname = chars.slice(0, surnameLength);
  const given = chars.slice(surnameLength);

  const rows = strokesOf(fullName, dataset);
  const surnameStrokes = rows.slice(0, surnameLength).map((r) => r.strokes);
  const givenStrokes = rows.slice(surnameLength).map((r) => r.strokes);

  const wuge = computeWuge(surnameStrokes, givenStrokes);
  const three = sancai(wuge.tian.value, wuge.ren.value, wuge.di.value);

  const grids = ['tian', 'ren', 'di', 'wai', 'zong'];
  const labels = { tian: '天格', ren: '人格', di: '地格', wai: '外格', zong: '总格' };
  const lucky = grids.filter((k) => wuge[k].level === '吉').map((k) => labels[k]);
  const unlucky = grids.filter((k) => wuge[k].level === '凶').map((k) => labels[k]);

  // 结论只做描述，不编一个假的百分制评分
  let verdict = '平稳';
  if (three.grade === '大吉' || three.grade === '吉') {
    verdict = wuge.ren.level === '吉' ? '吉' : '平稳';
  } else if (three.grade === '凶' || three.grade === '大凶') {
    verdict = '需调整';
  }

  return {
    name: chars.join(''),
    surname: surname.join(''),
    given: given.join(''),
    chars: rows,
    wuge,
    sancai: three,
    summary: { lucky, unlucky, verdict },
  };
}

/**
 * 自动判断姓的字数：三字以上且前两字命中复姓表，才算复姓。
 * @param {string[]} chars
 */
function detectSurnameLength(chars) {
  if (chars.length >= 3 && COMPOUND_SURNAMES.has(chars[0] + chars[1])) {
    return 2;
  }
  return 1;
}

/**
 * 把分析结果转成给人看的几行文字。
 * @param {object} result analyzeName 的返回值
 * @returns {string[]}
 */
export function explain(result) {
  const { wuge, sancai: three, summary } = result;
  return [
    `姓名：${result.name}（姓 ${result.surname} / 名 ${result.given}）`,
    `逐字康熙笔画：${result.chars.map((c) => `${c.char}${c.strokes}`).join(' ')}`,
    `天格 ${wuge.tian.value}（${wuge.tian.element}·${wuge.tian.level}）  `
      + `人格 ${wuge.ren.value}（${wuge.ren.element}·${wuge.ren.level}）  `
      + `地格 ${wuge.di.value}（${wuge.di.element}·${wuge.di.level}）  `
      + `外格 ${wuge.wai.value}（${wuge.wai.element}·${wuge.wai.level}）  `
      + `总格 ${wuge.zong.value}（${wuge.zong.element}·${wuge.zong.level}）`,
    `三才：${three.combo}（${three.grade}）—— ${three.reason}`,
    `吉格：${summary.lucky.join('、') || '无'}；凶格：${summary.unlucky.join('、') || '无'}`,
    `结论：${summary.verdict}`,
  ];
}
