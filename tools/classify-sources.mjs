#!/usr/bin/env node
/**
 * tools/classify-sources.mjs —— 归属/用途占位收敛（第三辑附）
 *
 * 干什么：对 SOURCES.json 中「归属：待定」或「用途：术数文献（待归支）」的 ready 条目：
 *   ① 能由底本正文确定的，定下归属并写「归属依据」（四库类目 / 道藏经名 / 卷端题名，
 *      均为底本内可逐字回查的句子）；用途改为对应的门类说明；
 *   ② 四库经部易类、史部目录类、子部类书等不属于十二支术数专书的，归属保留「待定」，
 *      写「归属说明」讲清原因，并以四库部目/卷端题名作「归属依据」，用途改记为「十二支外文献」。
 * 不改底本正文与文件名；重复执行幂等。
 * 用法：node tools/classify-sources.mjs           # 只报告
 *       node tools/classify-sources.mjs --apply   # 写 SOURCES.json
 */

import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'refs-texts');
const APPLY = process.argv.includes('--apply');
const norm = (s) => String(s).replace(/\s+/g, '').trim();
const flatBody = (raw) => {
  const i = raw.indexOf('\n---');
  return raw.slice(i < 0 ? 0 : raw.indexOf('\n', i + 1) + 1).replace(/\s+/g, ' ').trim();
};
const BRANCH3 = '3 相宅相墓之属（堪舆 · 十二支中最大的一支）';
const BRANCH5 = '5 命书相书之属';
const BRANCH7 = '7 杂技术之属（梦占 · 签占 · 文字术 · 杂占）';
const BRANCH8 = '8 三式独立';
const DAO = '道教/玄学';

const ASSIGN = {
  // 四库子部术数类 命书相书之属（正文提要直证）
  '玉照定真经': [BRANCH5, '术数类五', '命书相书类文献；本文件为原文查证'],
  '三命指迷赋': [BRANCH5, '术数类五', '命书相书类文献；本文件为原文查证'],
  '人伦大统赋': [BRANCH5, '术数类五', '命书相书类文献；本文件为原文查证'],
  '星命溯源': [BRANCH5, '术数类五', '命书相书类文献；本文件为原文查证'],
  '李虚中命书': [BRANCH5, '术数类五', '命书相书类文献；本文件为原文查证'],
  // 四库子部术数类 相宅相墓之属
  '发微论': [BRANCH3, '术数类三【相宅相墓之属】', '相宅相墓（堪舆）类文献；本文件为原文查证'],
  // 命书相书类（卷端题名直证）
  '命理探源': [BRANCH5, null, '命书相书类文献；本文件为原文查证'],
  '命理正宗': [BRANCH5, null, '命书相书类文献；本文件为原文查证'],
  '千里命稿': [BRANCH5, null, '命书相书类文献；本文件为原文查证'],
  '公笃相法': [BRANCH5, null, '命书相书类文献；本文件为原文查证'],
  '许负相法': [BRANCH5, null, '命书相书类文献；本文件为原文查证'],
  '鬼谷子神奇相法全书': [BRANCH5, null, '命书相书类文献；本文件为原文查证'],
  '星命总括': [BRANCH5, null, '命书相书类文献；本文件为原文查证'],
  '珞琭子三命消息赋注': [BRANCH5, null, '命书相书类文献；本文件为原文查证'],
  '乾元秘旨': [BRANCH5, null, '命书相书类文献；本文件为原文查证'],
  // 堪舆类（卷端题名直证）
  '葬书': [BRANCH3, null, '相宅相墓（堪舆）类文献；本文件为原文查证'],
  '天玉经': [BRANCH3, null, '相宅相墓（堪舆）类文献；本文件为原文查证'],
  '葬法倒杖': [BRANCH3, null, '相宅相墓（堪舆）类文献；本文件为原文查证'],
  '阳宅指南': [BRANCH3, null, '相宅相墓（堪舆）类文献；本文件为原文查证'],
  '二十四山八卦罗经图': [BRANCH3, null, '相宅相墓（堪舆）类文献；本文件为原文查证'],
  '地理古镜歌': [BRANCH3, null, '相宅相墓（堪舆）类文献；本文件为原文查证'],
  '本地姜地理峦头诀': [BRANCH3, null, '相宅相墓（堪舆）类文献；本文件为原文查证'],
  // 三式（六壬 / 奇门 / 遁甲，卷端题名直证）
  '六壬一字诀玉连环': [BRANCH8, null, '三式（六壬/奇门/遁甲）类文献；本文件为原文查证'],
  '六壬存验': [BRANCH8, null, '三式（六壬/奇门/遁甲）类文献；本文件为原文查证'],
  '六壬寻源': [BRANCH8, null, '三式（六壬/奇门/遁甲）类文献；本文件为原文查证'],
  '六壬心镜': [BRANCH8, null, '三式（六壬/奇门/遁甲）类文献；本文件为原文查证'],
  '六壬拃河棹': [BRANCH8, null, '三式（六壬/奇门/遁甲）类文献；本文件为原文查证'],
  '六壬括囊赋略疏': [BRANCH8, null, '三式（六壬/奇门/遁甲）类文献；本文件为原文查证'],
  '六壬管辂神书': [BRANCH8, null, '三式（六壬/奇门/遁甲）类文献；本文件为原文查证'],
  '壬占汇选': [BRANCH8, null, '三式（六壬/奇门/遁甲）类文献；本文件为原文查证'],
  '奇门旨归': [BRANCH8, null, '三式（六壬/奇门/遁甲）类文献；本文件为原文查证'],
  '奇门法窍': [BRANCH8, null, '三式（六壬/奇门/遁甲）类文献；本文件为原文查证'],
  '遁甲符应经': [BRANCH8, null, '三式（六壬/奇门/遁甲）类文献；本文件为原文查证'],
  // 签占（道藏经名直证）
  '洪恩灵济真君灵签': [BRANCH7, '经名：洪恩灵济真君灵签。撰人不详。', '签占类文献；本文件为原文查证'],
  // 道藏本（经名题记直证）
  '云笈七签': [DAO, null, '道教文献（道藏本）；本文件为原文查证'],
  '伊川击壤集': [DAO, null, '道教文献（道藏本）；本文件为原文查证'],
  '修炼须知': [DAO, null, '道教文献（道藏本）；本文件为原文查证'],
  '华阳陶隐居集': [DAO, null, '道教文献（道藏本）；本文件为原文查证'],
  '刘子': [DAO, null, '道教文献（道藏本）；本文件为原文查证'],
  '古文龙虎上经注': [DAO, null, '道教文献（道藏本）；本文件为原文查证'],
  '古文龙虎经注疏': [DAO, null, '道教文献（道藏本）；本文件为原文查证'],
  // 占候 / 占卜（卷端题名直证）
  '马王堆汉墓帛书五星占': ['2 占候之属', null, '占候（星占）类文献；本文件为原文查证'],
  '周易古占法': ['4 占卜之属', null, '占卜（筮占）类文献；本文件为原文查证'],
  '春秋占筮书': ['4 占卜之属', null, '占卜（筮占）类文献；本文件为原文查证'],
  '周易筮述': ['4 占卜之属', null, '占卜（筮占）类文献；本文件为原文查证'],
};

const PENDING = {
  '万氏石经考': ['四库史部目录类（金石），非十二支术数专书，保留待定', '四库史部目录类（金石）文献；本文件为原文查证'],
  '兰亭考': ['四库史部目录类（金石），非十二支术数专书，保留待定', '四库史部目录类（金石）文献；本文件为原文查证'],
  '兰亭续考': ['四库史部目录类（金石），非十二支术数专书，保留待定', '四库史部目录类（金石）文献；本文件为原文查证'],
  '书叙指南': ['四库子部类书（辞藻典故），非十二支术数专书，保留待定', '四库子部类书文献；本文件为原文查证'],
  '事林广记别集': ['子部类书（事林广记别集），非十二支术数专书，保留待定', '子部类书文献；本文件为原文查证'],
  '事林广记前集': ['子部类书（事林广记前集），非十二支术数专书，保留待定', '子部类书文献；本文件为原文查证'],
  '事林广记后集': ['子部类书（事林广记后集），非十二支术数专书，保留待定', '子部类书文献；本文件为原文查证'],
  '书目答问': ['史部目录类（书目），非十二支术数专书，保留待定', '史部目录类（书目）文献；本文件为原文查证'],
  '书目答问补正': ['史部目录类（书目），非十二支术数专书，保留待定', '史部目录类（书目）文献；本文件为原文查证'],
  '三易备遗': ['四库经部易类（易学），非十二支术数专书，保留待定', '四库经部易类（易学）文献；本文件为原文查证'],
  '丙子学易编': ['四库经部易类（易学），非十二支术数专书，保留待定', '四库经部易类（易学）文献；本文件为原文查证'],
  '东坡易传': ['经部易类（易学），非十二支术数专书，保留待定', '经部易类（易学）文献；本文件为原文查证'],
  '丰川易说': ['四库经部易类（易学），非十二支术数专书，保留待定', '四库经部易类（易学）文献；本文件为原文查证'],
  '乾坤凿度': ['四库经部易类（易学），非十二支术数专书，保留待定', '四库经部易类（易学）文献；本文件为原文查证'],
  '了斋易说': ['经部易类（易学），非十二支术数专书，保留待定', '经部易类（易学）文献；本文件为原文查证'],
  '仲氏易': ['四库经部易类（易学），非十二支术数专书，保留待定', '四库经部易类（易学）文献；本文件为原文查证'],
  '伊川易传': ['四库经部易类（易学），非十二支术数专书，保留待定', '四库经部易类（易学）文献；本文件为原文查证'],
  '像象管见': ['四库经部易类（易学），非十二支术数专书，保留待定', '四库经部易类（易学）文献；本文件为原文查证'],
  '儿易内仪以': ['四库经部易类（易学），非十二支术数专书，保留待定', '四库经部易类（易学）文献；本文件为原文查证'],
  '卦变考略': ['四库经部易类（易学），非十二支术数专书，保留待定', '四库经部易类（易学）文献；本文件为原文查证'],
  '周易卦爻经传训解': ['四库经部易类（易学），非十二支术数专书，保留待定', '四库经部易类（易学）文献；本文件为原文查证'],
  '易纬通卦验': ['易纬（谶纬）类文献，非十二支术数专书，保留待定', '易纬（谶纬）类文献；本文件为原文查证'],
};

function findQuote(body, title, explicit, preferTitle) {
  if (explicit) {
    return norm(body).includes(norm(explicit)) ? explicit : null;
  }
  // 已定支：卷端/目录题名直证优先（四库部目只说明大类，不直接说明术数支）
  if (preferTitle && body.includes(title)) return title;
  const m = body.match(/钦定四库全书\s*(经部[一二三四五六七八九十]+|史部[一二三四五六七八九十]+|子部[一二三四五六七八九十]+)/);
  if (m) return m[0].replace(/\s+/g, ' ');
  if (body.includes(title)) return title;
  return null;
}

const sources = JSON.parse(readFileSync(join(ROOT, 'SOURCES.json'), 'utf8'));
const stats = { assigned: 0, keptPending: 0, basisBad: 0, purposeCleared: 0, total: 0 };
const bad = [];

for (const [key, v] of Object.entries(sources)) {
  if (v.状态 !== 'ready') continue;
  const title = (key.match(/《([^》]+)》/) || [])[1] || key;
  const isPendingClass = v['归属'] === '待定';
  const isPendingPurpose = v['用途'] === '术数文献（待归支）';
  if (!isPendingClass && !isPendingPurpose) continue;
  const meta = ASSIGN[title];
  const pmeta = PENDING[title];
  if (!meta && !pmeta) { bad.push('未登记分类规则：' + key); continue; }
  const raw = readFileSync(join(SRC, key + '.md'), 'utf8');
  const body = flatBody(raw);
  const quote = findQuote(body, title, meta && meta[1] ? meta[1] : null, !!meta);
  if (!quote) { bad.push('归属依据查不到：' + key); stats.basisBad++; continue; }
  stats.total++;
  if (meta) {
    stats.assigned++;
    if (APPLY) { v['归属'] = meta[0]; v['归属依据'] = quote; delete v['归属说明']; }
    if (isPendingPurpose && meta[2]) { stats.purposeCleared++; if (APPLY) v['用途'] = meta[2]; }
    if (process.argv.includes('--list')) console.log(`${title} => ${meta[0]} || ${quote.slice(0, 40)}`);
  } else {
    stats.keptPending++;
    if (APPLY) { v['归属'] = '待定'; v['归属依据'] = quote; v['归属说明'] = pmeta[0]; }
    if (isPendingPurpose && pmeta[1]) { stats.purposeCleared++; if (APPLY) v['用途'] = pmeta[1]; }
    if (process.argv.includes('--list')) console.log(`${title} => 待定（${pmeta[0]}） || ${quote.slice(0, 40)}`);
  }
}

if (APPLY) writeFileSync(join(ROOT, 'SOURCES.json'), JSON.stringify(sources, null, 2) + '\n', 'utf8');
console.log(JSON.stringify({ apply: APPLY, ...stats, bad }, null, 2));
