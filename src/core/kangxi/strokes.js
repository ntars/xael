// 康熙笔画查询（KX-01）
// 数据来自 Unicode 官方 Unihan（kRSUnicode，即康熙部首索引）推导：
//   康熙笔画 = 214 部首的康熙笔画 + 部外笔画
// 数据集字段顺序：[部首号, 部外笔画, 康熙笔画, 繁体字, 拼音]

import { RADICAL_CHARS } from './data/radicals214.js';

/**
 * 查单个字的康熙笔画。
 * @param {string} char 一个汉字
 * @param {object} dataset 由 kangxi.json 载入的字典
 * @returns {object} 查不到时 found=false，其余字段为 null
 */
export function strokeOf(char, dataset) {
  const row = dataset && dataset[char];
  if (!row) {
    return {
      char,
      found: false,
      strokes: null,
      radical: null,
      radicalChar: null,
      extra: null,
      traditional: null,
      pinyin: null,
    };
  }
  const [radical, extra, strokes, traditional, pinyin] = row;
  return {
    char,
    found: true,
    strokes,
    radical,
    radicalChar: RADICAL_CHARS[radical - 1] || null,
    extra,
    traditional: traditional || null,
    pinyin: pinyin || null,
  };
}

/**
 * 批量查笔画。遇到数据集里没有的字会抛错，避免静默算错。
 * @param {string} text 纯汉字串
 * @param {object} dataset
 * @returns {object[]} 逐字结果
 */
export function strokesOf(text, dataset) {
  const chars = Array.from(String(text || ''));
  const rows = chars.map((c) => strokeOf(c, dataset));
  const missing = rows.filter((r) => !r.found).map((r) => r.char);
  if (missing.length) {
    throw new Error(`数据集里查不到这些字：${missing.join('、')}`);
  }
  return rows;
}
