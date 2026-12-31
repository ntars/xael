#!/usr/bin/env node
/**
 * tools/finalize-authors.mjs —— 朝代作者待著录收敛（第三辑）
 *
 * 干什么：对仍写「待定（待著录）/待核实」的底本，只依据底本正文可引用的句子补出朝代作者：
 *   ① 卷端题名/序跋/四库提要里写明撰、著、注、疏、辑、述、篆、手辑等署名者 → 逐字摘录该句为「著录依据」；
 *   ② 道藏灯仪/忏仪/斋仪等底本经名题记（或卷端）只列经名、卷数、底本出处而无撰人者 →
 *      统一标「不著撰人（道藏本无署名）」，以该经名题记/卷端题名为「著录依据」；
 *   ③ 全篇无署名的非道藏文献（地理醒心录、二十四山八卦罗经图、马王堆帛书等）→ 如实标「不著撰人（底本…无署名）」；
 *   ④ 底本节录内既无署名、旧目亦无作者（葬书、东坡易传、事林广记、六壬寻源等）→ 保留「待定（待著录）」，不编造。
 *
 * 不改底本正文、不改文件名；重复执行幂等。
 * 用法：node tools/finalize-authors.mjs           # 只报告
 *       node tools/finalize-authors.mjs --apply   # 写 refs-texts 头部与 SOURCES.json
 */

import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'refs-texts');
const APPLY = process.argv.includes('--apply');
const PLACEHOLDER = /待定|待核实|待著录/;
const norm = (s) => String(s).replace(/\s+/g, ' ').trim();
const flatBody = (raw) => {
  const i = raw.indexOf('\n---');
  return norm(i < 0 ? raw : raw.slice(raw.indexOf('\n', i + 1) + 1));
};

/* 道藏经名题记：有署名者按原文摘出，无署名者统一「不著撰人（道藏本无署名）」 */
function daozangProposal(body) {
  const m = body.match(/经名[：:；;]\s*([^。]{0,90}(?:。[^。]{0,90}){0,3}。)/);
  if (!m) return null;
  let line = norm(m[0]);
  const cut = line.indexOf('底本出处');
  if (cut >= 0) { const end = line.indexOf('。', cut); if (end >= 0) line = line.slice(0, end + 1); }
  const s = m[1];
  let mm;
  if ((mm = s.match(/宋([\u4e00-\u9fff]{2,4})注疏，([\u4e00-\u9fff]{2,5})印证/))) return { author: `宋·${mm[1]}注疏，${mm[2]}印证`, evidence: norm(mm[0]) };
  if ((mm = s.match(/原题雷霆猛吏都督([\u4e00-\u9fff]{2,4})着/))) return { author: `原题雷霆猛吏都督${mm[1]}着`, evidence: norm(mm[0]) };
  if ((mm = s.match(/唐末五代([\u4e00-\u9fff]{2,4})集/))) return { author: `唐末五代·${mm[1]}集`, evidence: norm(mm[0]) };
  if ((mm = s.match(/原题轩辕黄帝制/))) return { author: '原题轩辕黄帝制（宋金间道士假托）', evidence: norm(mm[0]) };
  if ((mm = s.match(/原题唐([\u4e00-\u9fff]{2,4})疏/))) return { author: `唐·${mm[1]}（原题）疏`, evidence: norm(mm[0]) };
  if ((mm = s.match(/不着编者，应出于元代/))) return { author: '不著编者（约元代）', evidence: line };
  if ((mm = s.match(/原题汉([\u4e00-\u9fff]{2,4})慕集/))) return { author: `汉·${mm[1]}（原题）慕集`, evidence: norm(mm[0]) };
  if ((mm = s.match(/唐末五代([\u4e00-\u9fff]{2,4})修/))) return { author: `唐末五代·${mm[1]}修`, evidence: norm(mm[0]) };
  if (/撰人不详|撰人不评|撰人不祥|不著撰人|不着撰人|未题撰人/.test(s)) return null;
  return { author: '不著撰人（道藏本无署名）', evidence: line };
}

/* 非道藏底本：卷端/序跋/提要内证（都从正文正则取，不手写未经正文证实的人名） */
const OTHER = [
  ['天玉经', (b) => { const m = b.match(/《天玉经》([\u4e00-\u9fff]{2,4})\s*内传上/); return m && { author: `${m[1]}（卷端题）`, evidence: m[0] }; }],
  ['乾元秘旨', (b) => { const m = b.match(/乾元秘旨--([\u4e00-\u9fff]{2,4})/); return m && { author: `${m[1]}（卷端题）`, evidence: m[0] }; }],
  ['命理正宗', (b) => { const m = b.match(/命理正宗-([\u4e00-\u9fff]{2,4})/); return m && { author: `${m[1]}（卷端题）`, evidence: m[0] }; }],
  ['地理古镜歌', (b) => { const m = b.match(/《地理古镜歌》([\u4e00-\u9fff]{2,4})纂/); return m && { author: `明·${m[1]}纂`, evidence: m[0] }; }],
  ['阳宅指南', (b) => { const m = b.match(/([\u4e00-\u9fff]{2,4})\s*《阳宅指南》/); return m && { author: `明·${m[1]}`, evidence: m[0] }; }],
  ['奇门旨归', (b) => { const m = b.match(/楚北兴国([\u4e00-\u9fff]{2,4})星源述/); return m && { author: `清·${m[1]}（星源）述`, evidence: m[0] }; }],
  ['遁甲符应经', (b) => { const m = b.match(/《遁甲符应经》三卷，宋·([\u4e00-\u9fff]{2,4})等撰/); return m && { author: `宋·${m[1]}等撰`, evidence: m[0] }; }],
  ['周易筮述', (b) => { const m = b.match(/国朝([\u4e00-\u9fff]{2,4}□+[\u4e00-\u9fff]{1,4}撰)/); return m && { author: `清·${m[1]}（字无异，号山史）`, evidence: m[0] }; }],
  ['许负相法', (b) => { const m = b.match(/乃高阳([\u4e00-\u9fff]{2,3})所撰/); return m && { author: `汉·${m[1]}撰`, evidence: m[0] }; }],
  ['太乙秘书', (b) => { const m = b.match(/宋([\u4e00-\u9fff]{2,4})所着有三式书/); return m && { author: `宋·${m[1]}著`, evidence: m[0] }; }],
  ['吕祖三尼医世说述管窥', (b) => { const m = b.match(/金盖山人([\u4e00-\u9fff]{2,4})着/); return m && { author: `清·${m[1]}著`, evidence: m[0] }; }],
  ['吕祖师三尼医世说述', (b) => { const m = b.match(/龙门第九代戒子([\u4e00-\u9fff]{2,3})辑\s*第十一代([\u4e00-\u9fff]{2,4})谨疏/); return m && { author: `清·${m[1]}辑，${m[2]}疏`, evidence: m[0] }; }],
  ['吕祖指玄篇诗注', (b) => { const m = b.match(/吕祖指玄篇诗注\s*([\u4e00-\u9fff]{2,4})注/); return m && { author: `${m[1]}注`, evidence: m[0] }; }],
  ['钟吕传道集', (b) => { const m = b.match(/题正阳真人([\u4e00-\u9fff]{2,4})云房述纯阳真人([\u4e00-\u9fff]{2,4})洞宾集华阳真人([\u4e00-\u9fff]{2,4})希圣传/); return m && { author: `题${m[1]}述，${m[2]}集，${m[3]}传`, evidence: m[0] }; }],
  ['阴符经玄解正义', (b) => { const m = b.match(/阴符经玄解者，([\u4e00-\u9fff]{2,4})所着/); const n = b.match(/归安([\u4e00-\u9fff]{2,4})笺注/); return m && n && { author: `${m[1]}著，${n[1]}笺注`, evidence: m[0] }; }],
  ['黄帝阴符经注', (b) => { const m = b.match(/──([\u4e00-\u9fff]{2,4})注解/); return m && { author: `唐·${m[1]}注解`, evidence: m[0] }; }],
  ['周易述', (b) => { const m = b.match(/周易述\s*元和([\u4e00-\u9fff]{2,4})撰/); return m && { author: `清·${m[1]}撰`, evidence: m[0] }; }],
  ['周易音义', (b) => { const m = b.match(/吴县开国男([\u4e00-\u9fff]{2,4})撰/); return m && { author: `唐·${m[1]}撰`, evidence: m[0] }; }],
  ['宅法举隅', (b) => { const m = b.match(/宅法举隅\s*清\s*锡山\s*([\u4e00-\u9fff]{2,4})\s*([\u4e00-\u9fff]{2,4})\s*手辑/); return m && { author: `清·${m[1]}（${m[2]}）手辑`, evidence: m[0] }; }],
  ['青乌经', (b) => { const m = b.match(/青乌经\s*——\s*([\u4e00-\u9fff]{2,4})\(著\)/); return m && { author: `${m[1]}（卷端题）著`, evidence: m[0] }; }],
  ['六壬一字诀玉连环', (b) => { const m = b.match(/近世([\u4e00-\u9fff]{2,4})潜心斯道/); return m && { author: `宋·${m[1]}述`, evidence: m[0] }; }],
  ['阴符发秘', (b) => { const m = b.match(/新校([\u4e00-\u9fff]{2,4})《阴符发秘》/); return m && { author: `清·${m[1]}著`, evidence: m[0] }; }],
  ['周易阐真', (b) => { const m = b.match(/栖云山素朴散人悟元子([\u4e00-\u9fff]{2,4})体述/); return m && { author: `清·${m[1]}（悟元道人）述`, evidence: m[0] }; }],
  ['通关文', (b) => { const m = b.match(/嘉庆十七年岁次壬申冬至日\s*素朴散人自序/); return m && { author: '清·素朴散人著', evidence: m[0] }; }],
  ['周易正义', (b) => { const m = b.match(/《周易正义》注魏·([\u4e00-\u9fff]{2,4})等疏唐·([\u4e00-\u9fff]{2,4})/); return m && { author: `魏·${m[1]}等注，唐·${m[2]}疏`, evidence: m[0] }; }],
  ['周易注疏', (b) => { const m = b.match(/魏([\u4e00-\u9fff]{2,4})晋([\u4e00-\u9fff]{2,4})注唐([\u4e00-\u9fff]{2,4})疏/); return m && { author: `魏·${m[1]}、晋·${m[2]}注，唐·${m[3]}疏`, evidence: m[0] }; }],
  ['周易略例', (b) => { const m = b.match(/周易略例\s*([\u4e00-\u9fff]{2,4})/); return m && { author: `魏·${m[1]}`, evidence: m[0] }; }],
  ['钦定仪象考成', (b) => { const m = b.match(/和硕荘亲王【臣】([\u4e00-\u9fff]{2,4})等谨\s*奏/); return m && { author: `清·${m[1]}等奉敕撰`, evidence: m[0] }; }],
  ['御纂周易折中', (b) => { const m = b.match(/深知大学士([\u4e00-\u9fff]{2,4})素学有本，易理精祥，特命修《周易折中》/); return m && { author: `清·${m[1]}等奉敕撰`, evidence: m[0] }; }],
  ['吕祖全书', (b) => { const m = b.match(/义陵无我子([\u4e00-\u9fff]{2,4})汇辑/); return m && { author: `${m[1]}汇辑`, evidence: m[0] }; }],
  ['神相铁关刀', (b) => { const m = b.match(/破纳云谷山人\s*谨识/); return m && { author: '云谷山人（原序）', evidence: m[0] }; }],
  ['栖云真人王志谨盘山语录', (b) => { const m = b.match(/栖云真人([\u4e00-\u9fff]{2,4})盘山语录/); return m && { author: `${m[1]}（栖云真人）述`, evidence: m[0] }; }],
  ['命理探源', (b) => { const m = b.match(/袁君是书，举前人之诀/); const n = b.match(/蜀南([\u4e00-\u9fff]{2,5}?)缉熙甫谨跋/); return m && n && { author: `袁氏（序称袁君）著，${n[1]}跋`, evidence: m[0] }; }],
  ['公笃相法', (b) => { const m = b.match(/公笃曰。相法一术/); return m && { author: '公笃（自号）', evidence: m[0] }; }],
  ['六壬拃河棹', (b) => { const m = b.match(/崇祯癸未年仙槎([\u4e00-\u9fff]{2,4})题于云门山屋/); return m && { author: `明·${m[1]}（自序）`, evidence: m[0] }; }],
  ['六壬管辂神书', (b) => { const m = b.match(/大六壬管辂神书卷一/); return m && { author: '题管辂（卷端题）', evidence: m[0] }; }],
  ['鬼谷子神奇相法全书', (b) => { const m = b.match(/鬼谷子神奇相法全书卷之一/); return m && { author: '题鬼谷子（卷端题）', evidence: m[0] }; }],
  ['关尹子', (b) => { const m = b.match(/关尹子曰：非有道不可言/); return m && { author: '题关尹子（卷端题）', evidence: m[0] }; }],
  ['重阳真人金关玉锁诀', (b) => { const m = b.match(/重阳真人金关玉锁诀/); return m && { author: '题重阳真人（卷端题）', evidence: m[0] }; }],
  ['纯阳吕真人药石制', (b) => { const m = b.match(/纯阳吕真人药石制/); return m && { author: '题纯阳吕真人（卷端题）', evidence: m[0] }; }],
  ['周易尚氏学', (b) => { const m = b.match(/《周易尚氏学》/); return m && { author: '尚氏（卷端题）', evidence: m[0] }; }],
  ['周易杭氏学', (b) => { const m = b.match(/《周易杭氏学》/); return m && { author: '杭氏（卷端题）', evidence: m[0] }; }],
  ['地理醒心录', (b) => { const m = b.match(/地理醒心录\s*龙势住，看左右/); return m && { author: '不著撰人（底本全篇无署名）', evidence: m[0] }; }],
  ['金锁玉关', (b) => { const m = b.match(/金锁玉关\(一\)\s*混饨初开立五方/); return m && { author: '不著撰人（底本无署名；旧目记清末民初）', evidence: m[0] }; }],
  ['二十四山八卦罗经图', (b) => { const m = b.match(/壬山兼子：/); return m && { author: '不著撰人（底本全篇无署名）', evidence: m[0] }; }],
  ['马王堆汉墓帛书五星占', (b) => { const m = b.match(/第一章木星/); return m && { author: '不著撰人（马王堆汉墓帛书，无署名）', evidence: m[0] }; }],
  ['元辰章醮立成历', (b) => { const m = b.match(/元辰章醮立成历\s*卷上\s*坛图法/); return m && { author: '不著撰人（道藏本无署名）', evidence: m[0] }; }],
  ['正一法文十箓召仪', (b) => { const m = b.match(/正一法文十箓召仪\s*一元命赤箓召/); return m && { author: '不著撰人（道藏本无署名）', evidence: m[0] }; }],
  ['金箓十回度人晚朝转经仪', (b) => { const m = b.match(/金箓十回度人晚朝转经仪\s*师堂序立/); return m && { author: '不著撰人（道藏本无署名）', evidence: m[0] }; }],
  ['金箓放生仪', (b) => { const m = b.match(/一卷。底本出处：《正统道藏》洞玄部威仪类。/); return m && { author: '不著撰人（道藏本无署名）', evidence: m[0] }; }],
  ['青玄救苦宝忏', (b) => { const m = b.match(/经名；青玄救苦宝忏。一卷。底本出处：《正统道藏》洞玄部威仪类。/); return m && { author: '不著撰人（道藏本无署名）', evidence: m[0] }; }],
  ['太上灵宝下元水官消愆灭罪忏', (b) => { const m = b.match(/太上灵宝下元水官消愆灭罪忏\s*尔时，元始天尊/); return m && { author: '不著撰人（道藏本无署名）', evidence: m[0] }; }],
  ['关窍要旨', (b) => { const m = b.match(/无名氏之自谓/); return m && { author: '不著撰人（清·闵一得跋）', evidence: m[0] }; }],
  ['六壬括囊赋略疏', (b) => { const m = b.match(/《大六壬括囊赋》略疏/); return m && { author: '不著撰人（底本全篇无署名）', evidence: m[0] }; }],
  ['断易鬼灵经', (b) => { const m = b.match(/秘传断易鬼灵经/); return m && { author: '不著撰人（底本全篇无署名）', evidence: m[0] }; }],
  ['周易', (b) => { const m = b.match(/周易\s*上经\s*下经\s*系辞上/); return m && { author: '不著撰人（先秦传本，经文无署名）', evidence: m[0] }; }],
];
const OTHER_MAP = new Map(OTHER);

function setHeaderField(raw, key, value) {
  const i = raw.indexOf('\n---');
  let head = i < 0 ? raw : raw.slice(0, i);
  const rest = i < 0 ? '' : raw.slice(i);
  const re = new RegExp('^-\\s*' + key + '\\s*[：:].*$', 'm');
  if (re.test(head)) head = head.replace(re, `- ${key}：${value}`);
  else {
    const lines = head.split('\n');
    let at = lines.findIndex((l) => l.startsWith('- 朝代作者'));
    if (at < 0) at = lines.findIndex((l) => l.startsWith('# '));
    lines.splice(at + 1, 0, `- ${key}：${value}`);
    head = lines.join('\n');
  }
  return head + rest;
}

const sources = JSON.parse(readFileSync(join(ROOT, 'SOURCES.json'), 'utf8'));
const stats = { resolved: 0, daozangAnonymous: 0, otherResolved: 0, left: 0, evidenceBad: 0 };
const leftList = [];

for (const [key, v] of Object.entries(sources)) {
  if (v.状态 !== 'ready') continue;
  if (!PLACEHOLDER.test(String(v['朝代作者'] || ''))) continue;
  const file = join(SRC, key + '.md');
  const raw = readFileSync(file, 'utf8');
  const body = flatBody(raw);
  const title = (key.match(/《([^》]+)》/) || [])[1] || key;
  let p = null;
  const dz = daozangProposal(body);
  if (dz) {
    p = dz;
    if (p.author === '不著撰人（道藏本无署名）') stats.daozangAnonymous++;
  } else if (OTHER_MAP.has(title)) {
    p = OTHER_MAP.get(title)(body);
  }
  if (!p || !p.author || !p.evidence) { stats.left++; leftList.push(key); continue; }
  // 校验：著录依据必须能在底本正文逐字查到（去空白后）
  if (!body.replace(/\s+/g, '').includes(String(p.evidence).replace(/\s+/g, ''))) {
    stats.evidenceBad++; leftList.push(key + ' [依据不符]'); continue;
  }
  stats.resolved++;
  if (p.author !== '不著撰人（道藏本无署名）') stats.otherResolved++;
  if (process.argv.includes('--list')) console.log(`${title} => ${p.author} || ${String(p.evidence).slice(0, 70)}`);
  if (APPLY) {
    let out = setHeaderField(raw, '朝代作者', p.author);
    out = setHeaderField(out, '著录依据', p.evidence);
    writeFileSync(file, out, 'utf8');
    v['朝代作者'] = p.author;
    v['著录依据'] = p.evidence;
  }
}

if (APPLY) writeFileSync(join(ROOT, 'SOURCES.json'), JSON.stringify(sources, null, 2) + '\n', 'utf8');
console.log(JSON.stringify({ apply: APPLY, ...stats, leftList }, null, 2));
