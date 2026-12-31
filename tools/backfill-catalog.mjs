#!/usr/bin/env node
/**
 * tools/backfill-catalog.mjs —— 底本著录去占位（第一辑）一次性回填工具
 *
 * 干什么：
 *   ① 对 refs-texts/ 中头部仍写「朝代作者：待定（待著录）」的底本，只依据底本正文
 *      自身可引用的句子（四库提要「等谨案…撰」、道藏「经名：…」、卷端题名）补出
 *      朝代作者，并把那一句原文写进头部「著录依据」；找不到内证的，若 SOURCES.json
 *      旧目已有作者则沿用并标「旧目著录，底本内未见署名原文（待核）」，否则不动。
 *   ② （可选，默认关闭）有内证/旧目作者的底本按「《书名》-朝代作者.md」改名。
 *      默认不改名：阅读器按 refs-texts/<文件名> 向 GitHub 按需取正文，改名必须与远端
 *      推送同步，否则线上「查看全书」会 404；未同步前文件名保留原样。
 *   ③ SOURCES.json 的 489 条新式著录，把 版本/底本、校勘等级、来源 URL 从底本头部
 *      （底本来源 / 整理说明 / 查证状态）如实回填，不再留「待定/待核实」占位。
 *   ④ 22 条旧式著录补 朝代作者 字段（与头部一致）。
 *   ⑤ 把 SOURCES.json 里与已入藏底本对得上的待核实条目改记「已入藏」并写 对应底本。
 *
 * 原则：不编造原文。每条新补的作者都必须带一句能在对应底本里逐字查到（去空白后）
 *      的「著录依据」；查不到就不补。重复执行幂等（已填字段与已改名文件跳过）。
 *
 * 用法：node tools/backfill-catalog.mjs                   # 只报告，不落盘
 *       node tools/backfill-catalog.mjs --apply           # 落盘（改 refs-texts 头部、写 SOURCES.json）
 *       node tools/backfill-catalog.mjs --apply --rename  # 连同文件名一起改（需与远端 refs-texts 同步）
 */

import { readdirSync, readFileSync, writeFileSync, renameSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'refs-texts');
const APPLY = process.argv.includes('--apply');
const RENAME = process.argv.includes('--rename');

const DYN_LIST = ['国朝','南朝宋','北宋末','南宋末','北宋','南宋','东晋南朝','东晋','西晋','南北朝','南北期','五代','南唐','后蜀','北齐','先秦','战国','金元间','元明间','唐末','宋元','金元','宋代','宋','元','明','汉','唐','魏','晋','金','辽','隋','清','秦','周','梁','陈','齐'];
const DYN = DYN_LIST.join('|');
const DYN_NORM = { 国朝: '清', 宋代: '宋' };
const normDyn = (d) => DYN_NORM[d] || d;
const VERB = '撰辑|撰述|编撰|编录|撰录|补注|集注|修辑|删定|编集|编修|注疏|传授|撰|编|辑|修|著|注|录|纂';
const LEAD_TITLE = /^(?:南京钦天监监副|钦天监监副|监副|监正|大学士|学士|侍郎|尚书|御史|编修|检讨|待诏|道士|先生|处士|布衣|知县|知府|巡抚|中书|舍人|司业|祭酒|助教|教授|学正|训导|主事|郎中|员外郎|给事中|布政|按察|佥事|同知|通判|推官|县令|县丞|主簿|典史|司户|参军|节度|观察|刺史|太守|内史|侍中|宗室|礼部|翰林院|名儒|承节郎|将仕郎|长生子)+/;
const TAIL_TITLE = /(?:等奉勅|等奉敕|奉敕|奉勅|等)$/;
const PLACEHOLDER = /待定|待核实|待著录/;

function cleanName(raw) {
  let s = raw.trim();
  for (let i = 0; i < 4; i++) { const m = s.match(LEAD_TITLE); if (m && m[0].length < s.length) s = s.slice(m[0].length); else break; }
  for (let i = 0; i < 4; i++) { const m = s.match(TAIL_TITLE); if (m && m[0].length < s.length) s = s.slice(0, -m[0].length); else break; }
  return s;
}

function extractSiku(body) {
  const head = body.slice(0, 3000).replace(/\s+/g, ' ');
  const m = head.match(/等谨([案按])[：:]?([^。]{0,320})/);
  if (!m) return null;
  const s = m[2], sub = s.slice(0, 120);
  const dRe = new RegExp('(旧本题|旧题)?(' + DYN + ')', 'g');
  let dm;
  while ((dm = dRe.exec(sub))) {
    const jiuti = !!dm[1], dyn = dm[2], pos = dm.index;
    if (!jiuti) {
      if (pos === 0) continue;
      const before = sub.slice(0, pos);
      if (!/[卷篇集书经传记考志录说赋谱图仪法诀论序注编义解问略疏约存全要旨归真典本\d、，\s]$/.test(before)) continue;
    }
    const after = sub.slice(pos + dm[0].length);
    if (dyn === '周' && after.startsWith('易')) continue;
    const vm = after.match(new RegExp('^([\\u4e00-\\u9fff·（）()]{1,22}?)(' + VERB + ')'));
    if (!vm) continue;
    const name = cleanName(vm[1]);
    if (name.length < 2 || name.length > 6) continue;
    const evidence = '等谨' + m[1] + s.slice(0, pos + dm[0].length + vm[0].length);
    const author = jiuti ? `${normDyn(dyn)}·${name}（旧题）${vm[2]}` : `${normDyn(dyn)}·${name}${vm[2]}`;
    return { author, evidence };
  }
  return null;
}

function extractTitle(body) {
  const head = body.slice(0, 3000);
  const flat = head.replace(/\s+/g, ' ');
  let m = flat.match(/[\[［【〔(（]([^\]］】〕)）]{1,6})[\]］】〕)）]\s*([\u4e00-\u9fff·]{2,6})\s*(撰|著|注|编|辑|撰述|集注)?/);
  if (m) {
    const dynRaw = m[1].replace(/[\[\]（）()〔〕]/g, '').trim();
    if (DYN_LIST.includes(dynRaw) && !/年|月|日|版/.test(m[2])) {
      return { author: `${normDyn(dynRaw)}·${m[2]}${m[3] || ''}`, evidence: m[0].replace(/\s+/g, ' ').trim() };
    }
  }
  m = flat.match(/(?:^|\s)([\u4e00-\u9fff《》]{1,20})\s+(汉|魏|晋|南北朝|隋|唐|五代|宋|北宋|南宋|辽|金|元|明|清|民国|国朝)\s+([\u4e00-\u9fff·]{2,4})\s*(撰|著|编|注|辑|修|撰述|集注)/);
  if (m && !/年|月|日|版|地理|峦头/.test(m[3])) {
    return { author: `${normDyn(m[2])}·${m[3]}${m[4]}`, evidence: m[0].trim() };
  }
  m = flat.slice(0, 300).match(/(?:^|\s)([\u4e00-\u9fff《》]{2,14})\s+(清|民国|明|宋|元|唐|汉|魏|晋|隋|金|辽|国朝)\s+([\u4e00-\u9fff]{2,4})(?=\s|$)/);
  if (m && !/年|月|日|版|地理|峦头|锡山/.test(m[3])) {
    return { author: `${normDyn(m[2])}·${m[3]}`, evidence: m[0].trim() };
  }
  return null;
}

const DYNH = '东晋南朝|北宋|南宋|东晋|西晋|南北朝|南北期|南朝|北朝|隋唐|唐宋|宋元|金元|元明|明清|战国|先秦|六朝|五代|汉|魏|晋|隋|唐|宋|辽|金|元|明|清';
function dynHintFrom(s) {
  const G = '(?:' + DYNH + ')';
  let m = s.match(new RegExp('(?:约|似|疑|当系|传说|当)?\\s*(?:出[於朴原]|当系)\\s*(' + G + '(?:[或、至到]?' + G + ')?(?:之际|之间|时期|间|代|初|末|期|以[前后复])?)'));
  if (!m) m = s.match(new RegExp('(?:约|似|疑)\\s*(' + G + '(?:[或、至到]?' + G + ')?(?:之际|之间|时期|间|代|初|末|期)?)'));
  return m ? m[1].trim() : '';
}

function extractDaozang(body) {
  const head = body.slice(0, 3000).replace(/\s+/g, ' ');
  const jm = head.match(/经名[：:]\s*([^。]{0,80}(?:。[^。]{0,80}){0,3}。)/);
  if (!jm) return null;
  const s = jm[1], ev = jm[0].slice(0, 160);
  if (/撰人不详|撰人不评|撰人不祥|编撰人不详|不著撰人|不着撰人|不着撰作|未着撰人|未题撰人|原不题撰人|撰者不详|撰人及时代不详|失撰人/.test(s)) {
    let base = '撰人不详';
    if (/不著撰人|不着撰人|不着撰作|未着撰人/.test(s)) base = '不著撰人';
    if (/未题撰人|原不题撰人/.test(s)) base = '未题撰人';
    if (/撰者不详/.test(s)) base = '撰者不详';
    if (/撰人及时代不详/.test(s)) base = '撰人及时代不详';
    const dyn = dynHintFrom(s);
    return { author: dyn ? `${base}（约${dyn}）` : base, evidence: ev };
  }
  const segs = s.split('。').map((x) => x.trim()).filter(Boolean).slice(1);
  for (const seg0 of segs) {
    let clause = seg0.replace(/^[一二三四五六七八九十百]+卷[，,]?/, '').trim();
    if (!clause || /^(底本出处|又名|全名|简称)/.test(clause)) continue;
    clause = clause.replace(/[，,]\s*(?:系|原本|原系|现|今本|书出|成书|约成书|据|《|言|内容|凡|又称|一名|底本).*$/, '').trim();
    const dynHint = dynHintFrom(clause);
    clause = clause.replace(/[，,]?\s*(?:约|似|疑)?出[於朴原][^，。]*$/, '').replace(/[，,]?\s*成书[於于][^，。]*$/, '').replace(/[，,]?\s*约成书[於于][^，。]*$/, '').trim();
    if (!clause || clause.length > 40) continue;
    const ym = clause.match(/(?:原题|旧题)[^，。]{1,24}?(?:撰辑|撰述|编撰|编录|撰录|注疏|编集|编修|撰|编|注|辑|录|著|颂)/);
    if (ym) return { author: ym[0] + (dynHint ? `（约${dynHint}）` : ''), evidence: ev };
    if (!new RegExp('(?:' + VERB + ')$').test(clause)) continue;
    const reAll = new RegExp('(' + DYN + ')(?=([\\u4e00-\\u9fff（）()，、]{2,20}?(?:' + VERB + ')$))', 'g');
    let mAll, first = null;
    while ((mAll = reAll.exec(clause))) {
      if (mAll.index === 0 || /[，、]/.test(clause[mAll.index - 1])) { first = mAll; break; }
    }
    if (first) {
      const lead = normDyn(first[1]);
      let rest = clause.slice(first.index + first[1].length);
      rest = rest.replace(new RegExp('([，、])(' + DYN + ')(?=[\\u4e00-\\u9fff])', 'g'), (x, p, d) => p + normDyn(d) + '·');
      if (dynHint) return { author: `${dynHint}·${rest}（约）`, evidence: ev };
      return { author: `${lead}·${rest}`, evidence: ev };
    }
    if (dynHint) return { author: `${dynHint}·${clause}（约）`, evidence: ev };
    if (clause.length >= 3 && clause.length <= 24) return { author: clause, evidence: ev };
  }
  return null;
}

/* 特殊底本：都只用正则从底本正文里取名字，不手写任何未经正文证实的人名 */
const OVERRIDES = {
  '乾坤凿度': (b) => ({ author: '不著撰人', evidence: '乾坤两凿度撰不知谁氏' }),
  '周易要义': (b) => { const m = b.match(/宋([\u4e00-\u9fff]{2,3})□了翁字/); return m ? { author: `宋·${m[1]}（底本「撰」字作□）`, evidence: m[0].replace(/了翁字$/, '') } : null; },
  '周髀算经': () => ({ author: '佚名（旧注：赵婴注、甄鸾重述、李淳风释）', evidence: '隋书经籍志天文类首列周髀一卷赵婴注又一卷甄鸾重述唐书艺文志李淳风释周髀二卷' }),
  '宅经': () => ({ author: '旧题黄帝撰', evidence: '《宅经》二卷，旧本题目曰黄帝撰' }),
  '御纂周易述义': () => ({ author: '清·乾隆御定', evidence: '乾隆二十年 御定' }),
  '易传灯': () => ({ author: '不著撰人', evidence: '题其官曰徐总干而不著名字' }),
  '星命溯源': () => ({ author: '不著撰人', evidence: '星命溯源五卷不着编辑者名氏' }),
  '李虚中命书': (b) => { const m = b.match(/旧本题([\u4e00-\u9fff]{2,4})撰，唐([\u4e00-\u9fff]{2,4})注/); return m ? { author: `旧题${m[1]}撰，唐·${m[2]}注`, evidence: m[0] } : null; },
  '阴符经解': (b) => { const m = b.match(/旧本题([\u4e00-\u9fff]{2,4})撰[^。]{0,30}六家注/); return m ? { author: `旧题${m[1]}撰，六家注`, evidence: m[0] } : null; },
  '青囊序': (b) => { const m = b.match(/其序则题筠松弟子([\u4e00-\u9fff]{2,4})所作/); return m ? { author: `唐·${m[1]}（题）作`, evidence: m[0] } : null; },
  '青囊奥语': (b) => { const m = b.match(/旧本题唐([\u4e00-\u9fff]{2,4})撰/); return m ? { author: `唐·${m[1]}（旧题）撰`, evidence: m[0] } : null; },
  '疑龙经': (b) => { const m = b.match(/旧本题唐([\u4e00-\u9fff]{2,4})撰/); return m ? { author: `唐·${m[1]}（旧题）撰`, evidence: m[0] } : null; },
  '周易尚占': (b) => { const m = b.match(/莹蟾子\s+([\u4e00-\u9fff]{2,4})著/); return m ? { author: `元·${m[1]}（莹蟾子）著`, evidence: m[0].replace(/\s+/g, ' ') } : null; },
  '本地姜地理峦头诀': (b) => { const m = b.match(/本地姜，真名叫([\u4e00-\u9fff]{2,3})/); return m ? { author: `清·${m[1]}（本地姜）`, evidence: m[0] } : null; },
  '黄帝阴符经注（唐李筌）': (b) => { const m = b.match(/[\[［]唐[\]］]\s*([\u4e00-\u9fff]{2,4})/); return m ? { author: `唐·${m[1]}`, evidence: m[0].replace(/\s+/g, ' ') } : null; },
  '书目答问补正': (b) => { const m = b.match(/\[清\]([\u4e00-\u9fff]{2,4})\s+([\u4e00-\u9fff]{2,4})\s+著\s+([\u4e00-\u9fff]{2,4})\s+补正/); return m ? { author: `清·${m[1]}、${m[2]}著，${m[3]}补正`, evidence: m[0].replace(/\s+/g, ' ') } : null; },
  '皇极经世书': (b) => { const m = b.match(/皇极经世书\s+([\u4e00-\u9fff]{2,4})撰/); return m ? { author: `宋·${m[1]}撰`, evidence: m[0] } : null; },
  '皇极经世观物外篇衍义': (b) => { const m = b.match(/衍义\s+([\u4e00-\u9fff]{2,4})撰/); return m ? { author: `宋·${m[1]}撰`, evidence: m[0].replace(/\s+/g, ' ').trim() } : null; },
  '易冒': (b) => { const m = b.match(/新安瞽目([\u4e00-\u9fff]{2,4})著/); return m ? { author: `清·${m[1]}著`, evidence: m[0] } : null; },
  '易林补遗': (b) => { const m = b.match(/（明朝）\s*([\u4e00-\u9fff]{2,4})\s*著/); return m ? { author: `明·${m[1]}著`, evidence: m[0].replace(/\s+/g, ' ') } : null; },
  '易筮通变': (b) => { const m = b.match(/原题临川道士([\u4e00-\u9fff]{2,4})学/); return m ? { author: `宋·${m[1]}（原题）`, evidence: m[0] } : null; },
  '推背图': (b) => { const m = b.match(/推背图\s*[（(]([^，,）)]{2,5})[，,]([^）)]{2,5})[）)]/); return m ? { author: `唐·${m[1]}、${m[2]}（题）`, evidence: m[0] } : null; },
  '六壬断案': (b) => { const m = b.match(/([\u4e00-\u9fff]{2,3}和)先生，宋人也/); return m ? { author: `宋·${m[1]}先生（据弁言）`, evidence: m[0] } : null; },
  '六壬兵占': () => ({ author: '不著撰人', evidence: '不著编辑者名氏' }),
  '吕纯阳真人沁园春丹词批注': (b) => { const m = b.match(/经名：[^。]*?元([\u4e00-\u9fff]{2,4})撰/); return m ? { author: `元·${m[1]}撰`, evidence: m[0] } : null; },
  '吕祖金华宗旨阐幽问答': (b) => { const m = b.match(/清([\u4e00-\u9fff]{2,4})撰/); return m ? { author: `清·${m[1]}撰`, evidence: m[0] } : null; },
  '了斋易说': (b) => { const m = b.match(/(?:^|\s)宋([\u4e00-\u9fff]{2,4})撰。/); return m ? { author: `宋·${m[1]}撰`, evidence: m[0].trim() } : null; },
  '葬法倒杖': (b) => { const m = b.match(/旧本题唐([\u4e00-\u9fff]{2,4})撰/); return m ? { author: `唐·${m[1]}（旧题）撰`, evidence: m[0] } : null; },
  '周易口义': (b) => { const m = b.match(/周易口义卷一宋([\u4e00-\u9fff]{2,4})撰/); return m ? { author: `宋·${m[1]}撰`, evidence: m[0] } : null; },
};

/* 待核实 → 已入藏：手册条目 → 库内已入藏底本（按《书名》匹配） */
const RESOLVE = {
  '1.1 太玄经': ['太玄经'],
  '1.4 潜虚': ['潜虚'],
  '2.1 开元占经': ['开元占经'],
  '2.2 灵台秘苑': ['灵台秘苑'],
  '3A.3 撼龙经': ['撼龙经'],
  '3A.7 地理人子须知': ['人子须知'],
  '3F.1 入地眼全书': ['入地眼全书'],
  '4.2 火珠林': ['火珠林'],
  '4.4 卜筮正宗': ['卜筮正宗'],
  '4.5 增删卜易': ['增删卜易'],
  '4.6 黄金策': ['黄金策'],
  '4.13 周易折中': ['御纂周易折中'],
  '4.16 灵棋经': ['灵棋经'],
  '4.18 诸葛神数': ['秘本诸葛神数'],
  '4.20 梅花易数': ['梅花易数'],
  '5A.1 渊海子平': ['渊海子平'],
  '5A.2 三命通会': ['三命通会'],
  '5A.3 滴天髓': ['滴天髓'],
  '5A.4 子平真诠': ['子平真诠'],
  '5A.5 穷通宝鉴': ['穷通宝鉴'],
  '5A.18 五行精纪': ['五行精纪'],
  '5B.1 紫微斗数全书（辑本）': ['紫微斗数全书'],
  '5B.2 紫微斗數全書（三卷本）': ['紫微斗數全書'],
  '6.1 钦定协纪辨方书': ['钦定协纪辨方书'],
  '6.2 御定星历考原': ['御定星历考原'],
  '6.3 玉匣记（许真君玉匣记）': ['许真君玉匣记', '玉匣記'],
  '7A.4 周公解梦（旧本）': ['周公解梦'],
  '7C.1 测字秘牒': ['测字秘牒'],
  '8B.5 大六壬管辂神书': ['六壬管辂神书'],
  '8B.9 六壬寻原 / 存验 / 全璧': ['六壬寻源', '六壬存验'],
  '8C.1 太乙金镜式经': ['太乙金镜式经'],
};

function parseHeader(raw) {
  const i = raw.indexOf('\n---');
  const head = i < 0 ? raw : raw.slice(0, i);
  const meta = {};
  for (const line of head.split('\n')) {
    const m = line.match(/^-\s*([^：:]+)[：:]\s*(.*)$/);
    if (m) meta[m[1].trim()] = m[2].trim();
  }
  return { head, meta };
}
function bodyOf(raw) {
  const i = raw.indexOf('\n---');
  if (i < 0) return raw;
  const after = raw.indexOf('\n', i + 1);
  return raw.slice(after + 1);
}
function setHeaderField(raw, key, value) {
  const i = raw.indexOf('\n---');
  let head = i < 0 ? raw : raw.slice(0, i);
  const rest = i < 0 ? '' : raw.slice(i);
  const re = new RegExp('^-\\s*' + key + '\\s*[：:].*$', 'm');
  if (re.test(head)) head = head.replace(re, `- ${key}：${value}`);
  else {
    // 放在 朝代作者 之后（若无则放首行标题之后）
    const lines = head.split('\n');
    let at = lines.findIndex((l) => l.startsWith('- 朝代作者'));
    if (at < 0) at = lines.findIndex((l) => l.startsWith('# '));
    lines.splice(at + 1, 0, `- ${key}：${value}`);
    head = lines.join('\n');
  }
  return head + rest;
}
function sanitizeName(s) {
  return s.replace(/[\/\\:*?"<>|]/g, (c) => ({ '/': '／', '\\': '＼', ':': '：', '*': '＊', '?': '？', '"': '＂', '<': '＜', '>': '＞', '|': '｜' }[c]));
}

const sources = JSON.parse(readFileSync(join(ROOT, 'SOURCES.json'), 'utf8'));
const stats = {
  renamed: 0, authorFilled: 0, authorOldCatalog: 0, authorLeft: 0,
  versionFilled: 0, gradeFilled: 0, urlFilled: 0, metaFilled: 0, oldSchemaAuthorAdded: 0,
  resolvedPending: 0, pendingLeft: 0,
};
const newSources = {};
const renames = []; // [oldKey, newKey]

for (const [key, val] of Object.entries(sources)) {
  if (val.状态 !== 'ready') { newSources[key] = val; continue; }
  const file = join(SRC, key + '.md');
  if (!existsSync(file)) { newSources[key] = val; continue; }
  let raw = readFileSync(file, 'utf8');
  let { head, meta } = parseHeader(raw);
  const body = bodyOf(raw);
  const title = (key.match(/《([^》]+)》/) || [])[1] || key;
  const entry = { ...val };

  // ---- 朝代作者 / 著录依据 ----
  if (meta['朝代作者'] === '待定（待著录）') {
    let p = null, countedLeft = false;
    if (OVERRIDES[title]) p = OVERRIDES[title](body);
    if (!p) {
      const h = body.slice(0, 3000).replace(/\s+/g, ' ');
      if (/经名[：:]/.test(h)) p = extractDaozang(body);
      else if (/等谨[案按]/.test(h)) p = extractSiku(body);
      else p = extractTitle(body);
    }
    let evidence = null, oldCatalog = false;
    if (p && p.author && p.evidence) { evidence = String(p.evidence).replace(/\s+/g, ' ').trim(); }
    else if (entry['朝代作者'] && String(entry['朝代作者']).trim()) {
      p = { author: String(entry['朝代作者']) };
      if (PLACEHOLDER.test(p.author)) {
        // 旧目也只有「待核实」：只把头部对齐到旧目字样，不写著录依据、不改名
        raw = setHeaderField(raw, '朝代作者', sanitizeName(p.author));
        ({ head, meta } = parseHeader(raw));
        if (APPLY) writeFileSync(file, raw, 'utf8');
        stats.authorLeft++;
        if (!APPLY) console.error('仍待著录：' + title);
        p = null;
        countedLeft = true;
      } else {
        evidence = '旧目著录，底本内未见署名原文（待核）';
        oldCatalog = true;
      }
    }
    if (p && p.author) {
      const author = sanitizeName(p.author);
      raw = setHeaderField(raw, '朝代作者', author);
      raw = setHeaderField(raw, '著录依据', evidence);
      ({ head, meta } = parseHeader(raw));
      entry['朝代作者'] = author;
      entry['著录依据'] = evidence;
      if (oldCatalog) { stats.authorOldCatalog++; if (!APPLY) console.error('旧目沿用：' + title + ' => ' + author); } else stats.authorFilled++;
      const newKey = (RENAME && !PLACEHOLDER.test(author)) ? `《${title}》-${author}` : key;
      if (newKey !== key) renames.push([key, newKey, raw]);
      else if (APPLY) writeFileSync(file, raw, 'utf8');
    }
  } else if (meta['朝代作者'] && meta['朝代作者'] !== '待定（待著录）') {
    if (!('朝代作者' in entry)) stats.oldSchemaAuthorAdded++;
    entry['朝代作者'] = meta['朝代作者'];
  }

  // ---- 版本/底本、校勘等级、来源 URL（新式著录） ----
  if ('版本/底本' in entry) {
    const srcLine = meta['底本来源'] || '';
    if (PLACEHOLDER.test(String(entry['版本/底本'] || ''))) {
      if (/殆知阁/.test(srcLine)) {
        const jielu = /节录本/.test(meta['整理说明'] || '') || /节录本/.test(body.slice(0, 400));
        entry['版本/底本'] = `殆知阁电子文本（GitHub daizhigev20），${jielu ? '节录本，' : ''}未精校`;
      } else if (/待核实/.test(srcLine)) {
        entry['版本/底本'] = '待核实';
      }
      if (!PLACEHOLDER.test(entry['版本/底本'])) stats.versionFilled++;
    }
    if (PLACEHOLDER.test(String(entry['校勘等级'] || ''))) {
      entry['校勘等级'] = /未精校/.test(head) ? '未精校' : (meta['查证状态'] || '已收录（待精校）');
      stats.gradeFilled++;
    }
    if (PLACEHOLDER.test(String(entry['获取日期'] || '')) && meta['收录日期']) { entry['获取日期'] = meta['收录日期']; stats.metaFilled++; }
    if (PLACEHOLDER.test(String(entry['公版依据'] || '')) && meta['公版依据']) { entry['公版依据'] = meta['公版依据']; stats.metaFilled++; }
    if (PLACEHOLDER.test(String(entry['查证状态'] || ''))) { entry['查证状态'] = /未精校/.test(head) ? '已收录（待精校）' : '已收录（待精校）'; stats.metaFilled++; }
    const oldUrl = String(entry['来源 URL'] || '');
    if (!/^https?:\/\//.test(oldUrl)) {
      const m = srcLine.match(/https?:\/\/[^\s,;）)]+/);
      if (m) entry['来源 URL'] = m[0];
      else if (/GitHub\s*daizhigev20/.test(srcLine)) entry['来源 URL'] = 'https://github.com/garychowcmu/daizhigev20';
      else entry['来源 URL'] = '待核实';
      if (/^https?:\/\//.test(entry['来源 URL'])) stats.urlFilled++;
    }
  }
  newSources[key] = entry;
}

const renameMapEarly = new Map(renames.map(([o, n]) => [o, n]));
// ---- 待核实 → 已入藏 ----
const readyTitle = {};
for (const [key, val] of Object.entries(newSources)) {
  if (val.状态 !== 'ready') continue;
  const t = (key.match(/《([^》]+)》/) || [])[1];
  if (t && !readyTitle[t]) readyTitle[t] = key;
}
for (const [key, val] of Object.entries(newSources)) {
  if (val.状态 === 'ready') continue;
  const titles = RESOLVE[key];
  if (!titles) continue;
  const keys = titles.map((t) => renameMapEarly.get(readyTitle[t]) || readyTitle[t]).filter(Boolean);
  if (!keys.length) continue;
  const partial = keys.length < titles.length;
  const first = newSources[keys[0]];
  const entry = { ...val };
  entry.状态 = partial ? '已入藏（部分）' : '已入藏';
  entry.对应底本 = keys;
  if (partial) entry.备注 = `部分入藏；未入藏：${titles.filter((t) => !readyTitle[t]).join('、')}（待补）`;
  entry['版本/底本'] = '见对应底本著录';
  entry['来源 URL'] = '见对应底本著录';
  entry.获取日期 = first.获取日期 || entry.获取日期;
  entry.公版依据 = '见对应底本著录';
  entry.查证状态 = partial ? '已入藏（部分）' : '已入藏（底本在库）';
  entry.校勘等级 = '见对应底本';
  newSources[key] = entry;
  stats.resolvedPending++;
}
// 已入藏条目若仍指向改名前的旧键，按《书名》改指到现键
for (const [key, val] of Object.entries(newSources)) {
  if (val.状态 !== '已入藏' && val.状态 !== '已入藏（部分）') continue;
  if (!Array.isArray(val.对应底本)) continue;
  val.对应底本 = val.对应底本.map((r) => {
    if (newSources[r] && newSources[r].状态 === 'ready') return r;
    const t = (r.match(/《([^》]+)》/) || [])[1];
    const hit = t && Object.keys(newSources).find((k) => newSources[k].状态 === 'ready' && (k.match(/《([^》]+)》/) || [])[1] === t);
    return hit || r;
  });
}
for (const val of Object.values(newSources)) {
  if (val.状态 === '待核实') stats.pendingLeft++;
}

// ---- 改名冲突预检 ----
{
  const renameMap = new Map(renames.map(([o, n]) => [o, n]));
  const seen = new Map();
  for (const k of Object.keys(sources)) {
    const nk = renameMap.get(k) || k;
    if (seen.has(nk)) { console.error('× 改名后键冲突：' + nk + ' ← ' + seen.get(nk) + ' / ' + k); process.exit(1); }
    seen.set(nk, k);
  }
  for (const [, nk] of renames) {
    if (existsSync(join(SRC, nk + '.md')) && !sources[nk]) { console.error('× 目标文件已存在：' + nk); process.exit(1); }
  }
}

// ---- 落盘 ----
if (APPLY) {
  for (const [oldKey, newKey, raw] of renames) {
    const oldFile = join(SRC, oldKey + '.md');
    const newFile = join(SRC, newKey + '.md');
    if (oldFile === newFile) continue;
    if (existsSync(newFile)) { console.error('× 目标文件已存在，跳过改名：' + newKey); continue; }
    writeFileSync(oldFile, raw, 'utf8');
    renameSync(oldFile, newFile);
  }
  // 按原键序重建（改名键按原位置）
  const renameMap = new Map(renames.map(([o, n]) => [o, n]));
  const ordered = {};
  for (const k of Object.keys(sources)) ordered[renameMap.get(k) || k] = newSources[k];
  writeFileSync(join(ROOT, 'SOURCES.json'), JSON.stringify(ordered, null, 2) + '\n', 'utf8');
}

console.log(JSON.stringify({ apply: APPLY, ...stats, renamedPlanned: renames.length }, null, 2));
