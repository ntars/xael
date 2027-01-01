/**
 * tests/qizheng-source.test.js —— 第二十八辑：看星命/七政四余与《星学大成》《乾元秘旨》逐条对拍
 *
 * 覆盖：
 *   《星学大成》→ 论禄勲（天元禄 10/10、勋位 10/10）、变曜歌诀（十干变曜，甲贵月/乙福金示例）、
 *                 七政旺宫星度歌（7/7 宫度宿度）、论庙旺尅忌歌（庙/乐/旺/制/刑伤五类）、
 *                 星曜喜宫歌（庙宫 11 曜、乐乡 11 曜）、星曜怒宫歌（5 星）、
 *                 定十二宫神二十八宿分野所属（28 宿分宫 28/28）
 *   《乾元秘旨》→ 正五行/变五行（十一曜生克 16/16、20/20 对，扶/蔽日/掩月；十干化禄 10/10）、
 *                 三台（十二支 12/12）、天官（十神化曜，甲年示例 10/10）、立命（生时加太阳顺数至卯）
 * 口径：命宿垣次法仍依《星命总括》；乾元秘旨太阳立命为参证并存不合并；看星命维持 B 不夸大。
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { FEATURES } from '../src/core/features/registry.js';
import {
  XIU_GONG, GONG_NAMES, GONG_WUXING, WANG_GONG, MIAO_GONG, LE_GONG, NU_GONG,
  HUA_YAO, BIAN_YAO_NAMES, LU_XUN, SHENG_KE, SANTAI, STAR_WUXING,
  gongOfXiu, wangGongOf, miaoWangOf, bianYaoOf, xunOf, shengKeOf, shengKeBetween,
  santaiOf, tianGuanOf, sunGongOfLon, liMingGongBySunHour, liMingYuan, siyuJiXiong,
} from '../src/core/qizheng/index.js';
import { qizhengText } from '../src/core/features/render/extra.js';

let pass = 0, fail = 0;
function eq(actual, expected, label) {
  const a = typeof actual === 'object' ? JSON.stringify(actual) : actual;
  const e = typeof expected === 'object' ? JSON.stringify(expected) : expected;
  if (a === e) pass += 1; else { fail += 1; console.error(`✗ ${label}: 期望 ${e}，实际 ${a}`); }
}
function ok(cond, label) { if (cond) pass += 1; else { fail += 1; console.error(`✗ ${label}`); } }

const DIR = new URL('../refs-texts/', import.meta.url);
const files = readdirSync(DIR);
const readBook = (title) => {
  const f = files.find((x) => x.startsWith(`《${title}》-`));
  if (!f) throw new Error('missing book ' + title);
  const raw = readFileSync(join(fileURLToPath(DIR), f), 'utf8');
  const i = raw.indexOf('\n---');
  const body = i < 0 ? raw : raw.slice(raw.indexOf('\n', i + 1) + 1);
  return { file: f, raw, body };
};
const STEMS = '甲乙丙丁戊己庚辛壬癸';
const ZHI = '子丑寅卯辰巳午未申酉戌亥';

/* ---------- 0. 底本与篇名在库 ---------- */
{
  const { body } = readBook('星学大成');
  for (const s of ['论禄勲', '变曜歌诀', '七政旺宫星度歌', '论庙旺尅忌歌', '星曜喜宫歌', '星曜怒宫歌', '定十二宫神二十八宿分野所属']) {
    ok(body.includes(s), `星学大成：${s}篇名在库`);
  }
  const { body: qy } = readBook('乾元秘旨');
  for (const s of ['正五行', '变五行', '三台', '天官', '立命生时加太阳上顺数至卯是']) {
    ok(qy.includes(s), `乾元秘旨：${s}原文在库`);
  }
}

/* ---------- 1. 《星学大成·论禄勲/变曜歌诀》+《乾元秘旨·变五行》十干化曜 ---------- */
{
  const { body } = readBook('星学大成');
  const { body: qy } = readBook('乾元秘旨');
  ok(body.includes('禄者天元禄甲火乙孛丙属木丁是金星戊土求己是太隂庚是水辛炁壬计癸罗防是也'), '星学大成：论禄勲天元禄原文在库（底本「太隂」「罗防」照录）');
  ok(body.includes('勲者甲在寅乙在卯丙戊在巳丁巳在午庚在申辛在酉壬在亥癸在子'), '星学大成：论禄勲勋位原文在库');
  ok(qy.includes('甲火，乙孛，丙木，丁金，戊土，己月，庚水，辛气，壬计，癸罗'), '乾元秘旨：变五行十干化禄原文在库');

  const m = qy.match(/甲火，乙孛，丙木，丁金，戊土，己月，庚水，辛气，壬计，癸罗/);
  const map = {};
  if (m) for (const x of m[0].matchAll(/([甲乙丙丁戊己庚辛壬癸])([火孛木金土月水气计罗])/g)) map[x[1]] = x[2];
  eq(Object.keys(map).length, 10, '乾元秘旨：十干化禄十字可解析');
  eq(STEMS.split('').filter((g) => map[g] === HUA_YAO[g]).length, 10, '乾元秘旨：十干化禄 10/10 与 HUA_YAO 相符');
  eq(Object.keys(HUA_YAO).length, 10, 'HUA_YAO 十干齐全');
  eq([HUA_YAO.甲, HUA_YAO.乙, HUA_YAO.丙, HUA_YAO.丁, HUA_YAO.戊, HUA_YAO.己, HUA_YAO.庚, HUA_YAO.辛, HUA_YAO.壬, HUA_YAO.癸].join(''), '火孛木金土月水气计罗', 'HUA_YAO 甲火乙孛丙木丁金戊土己月庚水辛气壬计癸罗');

  ok(body.includes('禄暗福耗防贵刑印囚权') && body.includes('火孛木金土月水炁计罗'), '星学大成：变曜歌诀十名与十曜原文在库');
  ok(body.includes('便知月化贵也') && body.includes('便知金化福也'), '星学大成：变曜歌诀甲贵月/乙福金示例原文在库');
  eq(BIAN_YAO_NAMES.join(''), '禄暗福耗防贵刑印囚权', '变曜十名序禄暗福耗防贵刑印囚权');
  eq(bianYaoOf('甲').贵, '月', '变曜：甲生人月化贵（示例对拍）');
  eq(bianYaoOf('乙').福, '金', '变曜：乙生人金化福（示例对拍）');
  eq(STEMS.split('').filter((g) => bianYaoOf(g) && bianYaoOf(g).禄 === HUA_YAO[g]).length, 10, '变曜：十年干起禄 10/10 与化曜表相符');
  eq(STEMS.split('').filter((g) => { const b = bianYaoOf(g); return b && Object.keys(b).length === 10 && BIAN_YAO_NAMES.every((n) => Object.values(HUA_YAO).includes(b[n])); }).length, 10, '变曜：十年干各布十曜 10/10 无重漏');

  eq(xunOf('甲'), '寅', '禄勲：甲在寅');
  eq(xunOf('乙'), '卯', '禄勲：乙在卯');
  eq(xunOf('丙'), '巳', '禄勲：丙在巳');
  eq(xunOf('丁'), '午', '禄勲：丁在午（底本「丁巳在午」当作丁己）');
  eq(xunOf('戊'), '巳', '禄勲：戊在巳');
  eq(xunOf('己'), '午', '禄勲：己在午');
  eq(xunOf('庚'), '申', '禄勲：庚在申');
  eq(xunOf('辛'), '酉', '禄勲：辛在酉');
  eq(xunOf('壬'), '亥', '禄勲：壬在亥');
  eq(xunOf('癸'), '子', '禄勲：癸在子');
  eq(Object.keys(LU_XUN).length, 10, 'LU_XUN 十干齐全');
}

/* ---------- 2. 七政旺宫 / 庙旺尅忌 / 喜宫怒宫 / 二十八宿分宫 ---------- */
{
  const { body } = readBook('星学大成');
  ok(body.includes('日据白羊十九间月入金牛第三度土在天秤二十一火居磨蝎四与七水居女上三五中金占双鱼必当室不离七与十三前据此求之始为的木经巨蟹初入鬼'), '星学大成：七政旺宫星度歌原文在库');
  for (const s of [
    '太阳躔娄宿八度是戌宫十九度也',
    '太阳躔胃宿六度是酉宫三度',
    '土躔亢宿六度是辰宫二十一度也',
    '火躔斗十八度并二十一度是丑宫四度与七度也',
    '水躔翼八度并十度是巳宫三度与五度也',
    '金在室七度并十三度属亥宫',
    '木在鬼初度并十三度属未宫',
  ]) ok(body.includes(s), `星学大成：七政旺宫注文「${s.slice(0, 8)}…」在库`);
  eq(WANG_GONG.日, { 宫: '戌', 宫名: '白羊', 宫度: '十九', 宿: '娄', 宿度: '八' }, '旺宫：日据白羊十九度、躔娄八度');
  eq(WANG_GONG.月, { 宫: '酉', 宫名: '金牛', 宫度: '三', 宿: '胃', 宿度: '六' }, '旺宫：月入金牛三度、躔胃六度（底本注文第二句讹作「太阳」）');
  eq(WANG_GONG.土, { 宫: '辰', 宫名: '天秤', 宫度: '二十一', 宿: '亢', 宿度: '六' }, '旺宫：土在天秤二十一、躔亢六度');
  eq(WANG_GONG.火, { 宫: '丑', 宫名: '磨蝎', 宫度: '四与七', 宿: '斗', 宿度: '十八并二十一' }, '旺宫：火居磨蝎四与七、躔斗十八与二十一');
  eq(WANG_GONG.水, { 宫: '巳', 宫名: '双女', 宫度: '三与五', 宿: '翼', 宿度: '八并十' }, '旺宫：水居女上三五、躔翼八与十');
  eq(WANG_GONG.金, { 宫: '亥', 宫名: '双鱼', 宫度: '七与十三', 宿: '室', 宿度: '七并十三' }, '旺宫：金占双鱼七与十三、室七与十三');
  eq(WANG_GONG.木, { 宫: '未', 宫名: '巨蟹', 宫度: '初与十三', 宿: '鬼', 宿度: '初并十三' }, '旺宫：木经巨蟹初入鬼、鬼初与十三');
  eq(Object.keys(WANG_GONG).length, 7, '七政旺宫 7 曜齐全');
  eq(wangGongOf('月').宿, '胃', 'wangGongOf(月) 躔胃宿');

  ok(body.includes('星辰本宫为庙堂生我之宫为乐乡我生之宫为旺度') && body.includes('星尅其宫名入制其星若忌号刑伤'), '星学大成：论庙旺尅忌歌原文在库');
  eq(miaoWangOf('木', '寅'), { star: '木', gong: '寅', starWuxing: '木', gongWuxing: '木', relation: '庙', label: '本宫为庙堂' }, '庙旺尅忌：木临寅本宫为庙');
  eq(miaoWangOf('木', '亥').relation, '乐', '庙旺尅忌：木临亥（水生木）为乐乡');
  eq(miaoWangOf('木', '午').relation, '旺', '庙旺尅忌：木临午（木生火）为旺度');
  eq(miaoWangOf('木', '辰').relation, '制', '庙旺尅忌：木临辰（木克土）为入制');
  eq(miaoWangOf('木', '酉').relation, '刑伤', '庙旺尅忌：木临酉（金克木）为刑伤');
  eq(miaoWangOf('月', '午').relation, '制', '庙旺尅忌：月水临午火为入制');
  eq(miaoWangOf('木', 'X'), null, '庙旺尅忌：非法宫返回 null');

  ok(body.includes('土丑罗寅火卯中金在辰宫计在巳水罗午地好相逢孛星惟向未中取紫炁申宫总一同日月戌方云入庙计都木亥尽亨通'), '星学大成：星曜喜宫歌庙宫原文在库');
  eq(MIAO_GONG, { 土: '丑', 罗: '寅', 火: '卯', 金: '辰', 计: '巳', 水: '午', 孛: '未', 气: '申', 日: '戌', 月: '戌', 木: '亥' }, '庙宫：土丑罗寅火卯金辰计巳水午孛未气申日月戌木亥 11 曜');
  ok(body.includes('土星子丑金辰酉未属太隂午太阳火星卯戌水巳申木星躔到亥兼寅罗防午上计都子紫来戌上孛逢辰'), '星学大成：星曜喜宫歌乐乡原文在库');
  eq(LE_GONG, { 土: ['子', '丑'], 金: ['辰', '酉'], 月: ['未'], 日: ['午'], 火: ['卯', '戌'], 水: ['巳', '申'], 木: ['亥', '寅'], 罗: ['午'], 计: ['子'], 气: ['戌'], 孛: ['辰'] }, '乐乡：十一曜乐宫照录原文');
  ok(body.includes('火烧牛角水漂羊土埋双女命寻常木打宝瓶须粉碎金骑人马实恓惶'), '星学大成：星曜怒宫歌原文在库');
  eq(NU_GONG, { 火: '酉', 水: '未', 土: '巳', 木: '子', 金: '寅' }, '怒宫：火酉水未土巳木子金寅 5 星');

  const groups = [
    ['角亢', '辰', '角亢秤宫辰属郑'],
    ['氐房心', '卯', '氐房心卯蝎宋游'],
    ['尾箕', '寅', '尾箕人马燕寅位'],
    ['斗牛', '丑', '斗牛磨蝎丑吴流'],
    ['女虚危', '子', '女虚危瓶齐子地'],
    ['室壁', '亥', '室壁双鱼亥卫州'],
    ['奎娄', '戌', '奎娄白羊鲁国戌'],
    ['胃昴毕', '酉', '胃昴毕酉赵金牛'],
    ['觜参', '申', '觜参隂阳申晋地'],
    ['井鬼', '未', '井鬼巨蟹未秦州'],
    ['柳星张', '午', '柳星张周狮子午'],
    ['翼轸', '巳', '翼轸双女楚已头'],
  ];
  let gOK = 0;
  for (const [xius, gong, phrase] of groups) {
    ok(body.includes(phrase), `星学大成：分宫原文「${phrase}」在库`);
    for (const x of xius) if (XIU_GONG[x] === gong) gOK += 1;
  }
  eq(gOK, 28, '星学大成：二十八宿分宫 28/28 与 XIU_GONG 相符');
  eq(Object.keys(XIU_GONG).length, 28, 'XIU_GONG 二十八宿齐全');
  eq(gongOfXiu('张'), { gong: '午', name: '狮子', wuxing: '火' }, '命宿张 → 午宫狮子火');
  eq(gongOfXiu('角'), { gong: '辰', name: '天秤', wuxing: '土' }, '命宿角 → 辰宫天秤土');
  eq(GONG_NAMES.戌, '白羊', '十二宫名：戌白羊');
  eq(GONG_WUXING.午, '火', '十二宫五行：午火');
}

/* ---------- 3. 《乾元秘旨》正五行 / 变五行 四余生克 ---------- */
{
  const { body } = readBook('乾元秘旨');
  const flat = body.replace(/\s+/g, '');
  ok(body.includes('正五行水生木，又生气；火生土，又生计；木生火，又生罗；金生水，又生孛，罗生计，又生土；气生罗，又生火；孛生气，又生木。土计生金，金扶月，金水孛扶日。'), '乾元秘旨：正五行生扶原文在库');
  ok(body.includes('水克火，又克罗；木克土，又克计；金克木，又克气；土克水，又克孛；计克孛，又克水；气克计，又克土；孛克罗，又克火；火罗克金，木气蔽日，土计掩月。'), '乾元秘旨：正五行克蔽掩原文在库');
  ok(flat.includes('变五行水生计，又生罗；火生木，又生金；木生土，又生月；金生月，又生土；土生水，又生气；计生火，又生孛；罗生孛，又生火；气生罗，又生计；孛生金，又生木；月生气，又生水。'), '乾元秘旨：变五行生原文在库');
  ok(flat.includes('水克火，又克孛；火克土，又克月；木克水，又克气；金克气，又克水；土克计，又克罗；计克木，又克金；罗克金，又克木；气克孛，又克火；孛克月，又克土；月克罗，又克计；太阳至尊独不与。'), '乾元秘旨：变五行克与太阳不与原文在库');

  const sumLen = (obj) => Object.values(obj).reduce((a, x) => a + x.length, 0);
  eq(sumLen(SHENG_KE.正五行.生), 16, '正五行：生 16 对');
  eq(sumLen(SHENG_KE.正五行.克), 16, '正五行：克 16 对');
  eq(Object.values(SHENG_KE.正五行.扶).flat().length, 4, '正五行：扶 4 对（金扶月、金水孛扶日）');
  eq(SHENG_KE.正五行.蔽日, ['木', '气'], '正五行：木气蔽日 2');
  eq(SHENG_KE.正五行.掩月, ['土', '计'], '正五行：土计掩月 2');
  eq(sumLen(SHENG_KE.变五行.生), 20, '变五行：生 20 对');
  eq(sumLen(SHENG_KE.变五行.克), 20, '变五行：克 20 对');

  eq(SHENG_KE.正五行.生.水, ['木', '气'], '正五行：水生木又生气');
  eq(SHENG_KE.正五行.克.计, ['孛', '水'], '正五行：计克孛又克水');
  eq(SHENG_KE.正五行.克.孛, ['罗', '火'], '正五行：孛克罗又克火');
  eq(SHENG_KE.正五行.克.火, ['金'], '正五行：火克金');
  eq(SHENG_KE.正五行.克.罗, ['金'], '正五行：罗克金');
  eq(SHENG_KE.正五行.克.木, ['土', '计'], '正五行：木克土又克计');
  eq(SHENG_KE.变五行.生.计, ['火', '孛'], '变五行：计生火又生孛');
  eq(SHENG_KE.变五行.克.月, ['罗', '计'], '变五行：月克罗又克计');
  eq(SHENG_KE.变五行.克.孛, ['月', '土'], '变五行：孛克月又克土');
  eq(SHENG_KE.变五行.生.日, [], '变五行：太阳至尊独不与（日无生）');
  eq(SHENG_KE.变五行.克.日, [], '变五行：太阳至尊独不与（日无克）');

  eq(shengKeBetween('水', '木', '正五行'), '生', '生克：水木正五行相生');
  eq(shengKeBetween('水', '木', '变五行'), '被克', '生克：水木变五行木克水（异说并存）');
  eq(shengKeBetween('孛', '火', '正五行'), '克', '生克：孛火正五行相克');
  eq(shengKeBetween('孛', '火', '变五行'), '无', '生克：孛火变五行无生克');
  eq(shengKeBetween('月', '计', '变五行'), '克', '生克：月计变五行相克');
  eq(shengKeOf('计', '正五行').生, ['金'], '生克：计正五行生金（「土计生金」按土计皆生金录）');
  eq(shengKeOf('计', '正五行').被克, ['木', '气'], '生克：计正五行被木气所克');
  eq(shengKeOf('日', '变五行').生, [], '生克：日变五行无生');
  eq(shengKeOf('X', '正五行'), null, '生克：非法星返回 null');
}

/* ---------- 4. 《乾元秘旨》三台 / 天官 / 立命 ---------- */
{
  const { body } = readBook('乾元秘旨');
  ok(body.includes('子年辰，丑年巳，寅年午，卯年未，辰年申，巳年酉，午年戌，未年亥，申年子，酉年丑，戌年寅，亥年卯'), '乾元秘旨：三台十二支原文在库');
  const line = body.match(/子年辰，丑年巳，寅年午，卯年未，辰年申，巳年酉，午年戌，未年亥，申年子，酉年丑，戌年寅，亥年卯/);
  const st = {};
  if (line) for (const m of line[0].matchAll(/([子丑寅卯辰巳午未申酉戌亥])年([子丑寅卯辰巳午未申酉戌亥])/g)) st[m[1]] = m[2];
  eq(Object.keys(st).length, 12, '乾元秘旨：三台十二支可解析');
  eq(ZHI.split('').filter((z) => st[z] === SANTAI[z]).length, 12, '乾元秘旨：三台十二支 12/12 与 SANTAI 相符');
  eq(santaiOf('子'), '辰', '三台：子年辰');
  eq(santaiOf('午'), '戌', '三台：午年戌');
  eq(santaiOf('亥'), '卯', '三台：亥年卯');

  ok(body.includes('甲以辛为官，辛之化禄为气，气即天官；以庚为七煞，庚之化禄为水，水即七煞；以丁为伤官，丁之化禄为金，金即伤官；以丙为食神，丙之化禄为木，木即食神；以己为正财，己之化禄为月，月即正财；以戊为偏财，戊之化禄为土，土即偏财；以壬为偏印，壬之化禄为计，计即偏印；以癸为正印，癸之化禄为罗，罗即正印；以乙为劫财，乙之化禄为孛，孛即劫财；甲之化禄为火，火即元禄。余仿此。'), '乾元秘旨：天官甲年十神化曜示例原文在库');
  const tg甲 = tianGuanOf('甲');
  eq(Object.fromEntries(Object.entries(tg甲).map(([k, v]) => [k, v.星])), {
    元禄: '火', 劫财: '孛', 食神: '木', 伤官: '金', 偏财: '土',
    正财: '月', 七煞: '水', 天官: '气', 偏印: '计', 正印: '罗',
  }, '天官：甲年十神化曜 10/10 与原文示例相符');
  eq(STEMS.split('').filter((g) => { const t = tianGuanOf(g); return t && Object.keys(t).length === 10 && Object.values(t).every((x) => HUA_YAO[x.干] === x.星); }).length, 10, '天官：十年干十神化曜 10/10 按化曜表推齐');
  eq(tianGuanOf('甲').天官.星, HUA_YAO.辛, '天官：甲以辛为官，辛化气即天官');

  ok(body.includes('立命生时加太阳上顺数至卯是。'), '乾元秘旨：立命原文在库');
  eq(sunGongOfLon(0).gong, '戌', '太阳宫：黄经 0° 白羊戌');
  eq(sunGongOfLon(30).gong, '酉', '太阳宫：黄经 30° 金牛酉');
  eq(sunGongOfLon(90).gong, '未', '太阳宫：黄经 90° 巨蟹未');
  eq(sunGongOfLon(180).gong, '辰', '太阳宫：黄经 180° 天秤辰');
  eq(sunGongOfLon(270).gong, '丑', '太阳宫：黄经 270° 磨蝎丑');
  eq(sunGongOfLon(330).gong, '亥', '太阳宫：黄经 330° 双鱼亥');
  eq(liMingGongBySunHour('子', '子').mingGong, '卯', '立命：太阳子、生时子 → 命宫卯');
  eq(liMingGongBySunHour('子', '午').mingGong, '酉', '立命：太阳子、生时午 → 命宫酉');
  eq(liMingGongBySunHour('午', '子').mingGong, '酉', '立命：太阳午、生时子 → 命宫酉');
  eq(liMingGongBySunHour('戌', '午').mingGong, '未', '立命：太阳戌、生时午 → 命宫未');
  eq(liMingGongBySunHour('X', '子'), null, '立命：非法太阳宫返回 null');
}

/* ---------- 5. 出料、注册表与证据档（维持 B） ---------- */
{
  const ent = { date: { year: 2024, month: 2, day: 10 }, time: { hour: 12 }, gender: 'male' };
  const out = (await qizhengText(ent, '张 孛 火')).text;
  for (const s of [
    '命宿：张', '偏垣', '定十二宫神二十八宿分野所属', '午宫（狮子）', '论庙旺尅忌歌',
    '制（星克其宫名入制）', '七政旺宫星度歌', '月旺酉宫金牛三度', '星曜喜宫歌', '庙宫 戌',
    '乐乡 未', '乾元秘旨', '正五行', '变五行', '四余生克', '年干支：甲辰', '天元禄',
    '变曜', '禄火', '贵月', '三台', '辰年三台在申', '天官十神', '天官气', '太阳宫',
    '乾元秘旨立命', '命宫酉', '证据档：B',
  ]) ok(out.includes(s), `看星命出料含「${s}」`);
  ok(!out.includes('证据档：A'), '看星命出料维持 B 不夸大升 A');

  const f = FEATURES.find((x) => x.key === 'qizheng');
  const chapters = [
    '星学大成·论禄勲', '星学大成·变曜歌诀', '星学大成·七政旺宫星度歌', '星学大成·论庙旺尅忌歌',
    '星学大成·星曜喜宫歌', '星学大成·星曜怒宫歌', '星学大成·定十二宫神二十八宿分野所属',
    '乾元秘旨·正五行', '乾元秘旨·变五行', '乾元秘旨·三台', '乾元秘旨·天官', '乾元秘旨·立命',
  ];
  for (const c of chapters) ok(f && f.source.includes(`《${c}》`), `看星命注册表出处含《${c}》`);
  ok(f && f.source.includes('《星命总括》') && f.source.includes('《星命溯源》'), '看星命注册表保留原《星命总括》《星命溯源》出处');

  const map = readFileSync(new URL('../docs/EVIDENCE-MAP.md', import.meta.url), 'utf8');
  const row = map.split('\n').find((l) => /^\|\s*39\s*\|/.test(l)) || '';
  ok(row.includes('看星命') && /\|\s*B\s*\|/.test(row), 'EVIDENCE-MAP 第 39 项看星命维持 B 档');
  ok(row.includes('星学大成') && row.includes('乾元秘旨'), 'EVIDENCE-MAP 第 39 项已列《星学大成》《乾元秘旨》');
}

export const passed = pass;
export const failed = fail;
if (process.argv[1] && process.argv[1].endsWith('qizheng-source.test.js')) {
  console.log(`通过 ${pass} 项断言，失败 ${fail} 项`);
  process.exit(fail ? 1 : 0);
}
