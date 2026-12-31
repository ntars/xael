/**
 * src/core/common/companions/index.js —— 每部底本的配套内容分类（图示/符咒/阵盘/掌面/书影）
 *
 * 只按书名与著录归类，不改底本；同一部书可由 UI 用同一 kind 的代码绘图器渲染。
 * 类别：talisman 符箓 / ritual 灯仪斋醮 / hexagram 易卦 / star 星占七政 /
 *       compass 风水罗盘 / face 面相 / palm 手相 / pillars 命理四柱 /
 *       nine-palace 三式九宫 / calendar 历法 / alchemy 丹道 / scripture 经文 / scroll 文献书影
 */
const RULES = [
  ['talisman', /符|箓|籙|符图|神咒|咒经|真言|法印/],
  ['ritual', /灯仪|宝忏|忏|醮|斋|科仪|仪|行道|转经|拔度|炼度|度亡|九幽|破狱|救苦|九阳|五苦|五老|九巵|放生|投简|解坛|启坛|三献|酌献|满愿|延寿|消灾|祈福|谢恩|威仪|传授|受箓|阅箓|法服|坛|朝真|发愿|忏悔|灯/],
  ['alchemy', /参同契|悟真|黄庭|龙虎|铅汞|金丹|内丹|炉鼎|金关玉锁|通关文|指玄|修真|坐忘|大丹|还丹|丹经|丹诀|丹词|丹道|性命圭旨|入药镜/],
  ['compass', /宅经|葬书|撼龙|疑龙|青囊|天玉|催官|地理|人子须知|金锁|入地眼|阳宅|罗经|倒杖|青乌|堪舆|宅法|发微论|阴符发秘|二十四山/],
  ['hexagram', /周易|易传|易说|易注|易解|易义|易象|易本义|易图|易通|易简|易冒|易林|易纬|易筮|卦|爻|京氏|火珠林|梅花|卜筮|断易|卜法|焦氏|太玄|潜虚|灵棋|金钱课|诸葛|推背|三易/],
  ['star', /七政|推步|仪象|星经|星占|占经|乙巳占|灵台秘苑|五星占|演禽|星命|星学|星平|天文|浑仪|周髀|盘天经|乾元秘旨|天原发微|皇极经世|星历/],
  ['face', /相法|神相|柳庄|冰鉴|人伦大统|许负|玉管照神|公笃|相书|相术|面相/],
  ['palm', /掌|手相|手纹/],
  ['pillars', /三命|渊海|子平|滴天髓|穷通|神峰|命理|命书|命稿|玉照|珞琭|李虚中|五行精纪|星命/],
  ['nine-palace', /奇门|遁甲|六壬|太乙|金口诀|壬归|壬占|毕法|烟波/],
  ['calendar', /玉匣|历法|时宪|万年历|星历考原|月令|节气/],
  ['scripture', /经|咒|忏|诰|赞|颂|篇/],
];

/** 去掉常见经名冠首，留下可用于符面/书影的短词 */
export function shortGlyph(title, n = 6) {
  let t = String(title || '')
    .replace(/^(太上|上清|玉清|太清|高上|元始天尊说|九天应元|无上|灵宝|洞玄|洞真|洞神|正一|上清|高上|太上老君说|太上洞玄|太上洞真|太上说|九天|三天|灵宝无量|洞玄灵宝)+/, '')
    .replace(/[《》]/g, '');
  return Array.from(t).slice(0, n).join('') || String(title || '').slice(0, n);
}

/* 各类底本的“书内用语”词表：从正文中捡出现过的实词，供图示旁注，不改原文。 */
const TERM_LISTS = {
  talisman: ['符', '箓', '籙', '神咒', '真言', '法印', '敕令', '五岳', '镇宅', '护身', '佩带', '吞服'],
  ritual: ['天尊', '帝君', '星君', '真君', '元君', '神王', '菩萨', '祖师', '真人', '灯仪', '宝忏', '斋醮', '行道', '转经', '拔度', '炼度'],
  hexagram: ['乾', '坤', '屯', '蒙', '需', '讼', '师', '比', '小畜', '履', '泰', '否', '同人', '大有', '谦', '豫', '随', '蛊', '临', '观', '噬嗑', '贲', '剥', '复', '无妄', '大畜', '颐', '大过', '坎', '离', '咸', '恒', '遁', '大壮', '晋', '明夷', '家人', '睽', '蹇', '解', '损', '益', '夬', '姤', '萃', '升', '困', '井', '革', '鼎', '震', '艮', '渐', '归妹', '丰', '旅', '巽', '兑', '涣', '节', '中孚', '小过', '既济', '未济', '卦', '爻'],
  star: ['角', '亢', '氐', '房', '心', '尾', '箕', '斗', '牛', '女', '虚', '危', '室', '壁', '奎', '娄', '胃', '昴', '毕', '觜', '参', '井', '鬼', '柳', '星', '张', '翼', '轸', '岁星', '荧惑', '填星', '太白', '辰星', '七政', '四余'],
  compass: ['二十四山', '罗经', '八卦', '九宫', '乾', '坤', '艮', '巽', '甲', '乙', '丙', '丁', '庚', '辛', '壬', '癸', '子', '午', '卯', '酉', '宅', '墓', '龙', '水', '砂', '向'],
  face: ['三停', '五官', '五岳', '天庭', '地阁', '印堂', '山根', '颧骨', '人中', '眉', '眼', '耳', '鼻', '口', '骨', '气色', '神'],
  palm: ['掌', '纹', '手', '八卦', '乾', '坎', '艮', '震', '巽', '离', '坤', '兑', '纹路', '掌纹', '指'],
  pillars: ['十神', '正官', '七杀', '正印', '偏印', '正财', '偏财', '食神', '伤官', '比肩', '劫财', '大运', '流年', '月令', '格局', '用神', '调候', '五行', '纳音', '神煞'],
  'nine-palace': ['休门', '生门', '伤门', '杜门', '景门', '死门', '惊门', '开门', '值符', '值使', '九星', '八神', '三奇', '六仪', '天盘', '地盘', '九宫'],
  calendar: ['二十四节气', '节气', '朔', '望', '闰月', '干支', '甲子', '冬至', '夏至', '春分', '秋分', '历法'],
  alchemy: ['铅', '汞', '龙', '虎', '炉', '鼎', '周天', '火候', '药物', '金丹', '还丹', '黄芽', '沐浴', '抽添'],
  scripture: ['天尊', '真人', '大道', '经', '咒', '奉', '敕', '玉清', '上清', '灵宝', '无上', '元始'],
  scroll: ['卷', '篇', '目录', '序', '论', '说', '记', '传', '集', '注', '疏', '解', '录', '书目'],
};

const TERM_NOISE = new Set(['右符', '此符', '书符', '画符', '灵符', '其符', '之符', '符', '箓', '籙', '神咒', '真言', '法印']);
function pickTerms(kind, body, title) {
  const s = String(body || '');
  const out = [];
  // 符箓/科仪先抽正文里带具体名称的词（如「镇诸怪符」「度厄保命长存符」「元始天尊」）
  const phraseRe = kind === 'talisman'
    ? /([\u4e00-\u9fa5]{2,10}[符箓])/g
    : kind === 'ritual' ? /([\u4e00-\u9fa5]{2,8}(?:天尊|帝君|星君|真君|元君|菩萨|真人))/g : null;
  if (phraseRe) {
    const count = new Map();
    for (const m of s.matchAll(phraseRe)) {
      const t = m[1];
      if (!TERM_NOISE.has(t)) count.set(t, (count.get(t) || 0) + 1);
    }
    for (const [t] of [...count.entries()].sort((a, b) => b[1] - a[1] || b[0].length - a[0].length).slice(0, 6)) out.push(t);
  }
  const list = TERM_LISTS[kind] || [];
  for (const t of list) {
    if (out.length >= 8) break;
    if (s.includes(t) && !out.includes(t)) out.push(t);
  }
  if (!out.length) for (const ch of Array.from(String(title || '').replace(/[《》]/g, ''))) { if (!out.includes(ch)) out.push(ch); if (out.length >= 8) break; }
  return out;
}

/**
 * 底本 → 配套图示描述。
 * @param {{id:string,title:string,meta?:object}} b
 * @param {string} [body] 底本正文（构建期传入；只用于抽取书内用语，不改写）
 * @returns {{kind:string,label:string,glyph:string,note:string,terms:string[]}}
 */
export function companionOf(b, body = '') {
  const title = String(b && b.title || '');
  let kind = 'scroll';
  if (/阴符经/.test(title)) kind = 'scripture';
  else if (/神相铁关刀|公笃相法/.test(title)) kind = 'palm';
  else {
    for (const [k, re] of RULES) { if (re.test(title)) { kind = k; break; } }
  }
  const labels = {
    talisman: '符箓图式', ritual: '灯仪斋醮坛图', hexagram: '卦象图', star: '星宿周天图',
    compass: '罗盘方位图', face: '面相部位图', palm: '掌纹八卦图', pillars: '四柱命理格',
    'nine-palace': '三式九宫盘', calendar: '历法节气盘', alchemy: '丹炉周天图',
    scripture: '经文版式图', scroll: '文献书影',
  };
  const notes = {
    talisman: '按书名与经题以代码绘符式（敕令、符胆、符脚与印章），非影印符图。',
    ritual: '按灯仪/斋醮体例以代码绘坛场、灯位与神位方位，非实物照片。',
    hexagram: '按易卦结构以代码绘六十四卦/八卦爻画，爻线由程序绘制。',
    star: '按二十八宿与七政周天以代码绘星盘，宿名依原书体系。',
    compass: '按二十四山、八卦与罗经层圈以代码绘罗盘。',
    face: '按三停、五官、五岳以代码绘面相部位示意。',
    palm: '按掌上八卦与掌纹以代码绘手相示意。',
    pillars: '按四柱干支结构以代码绘命理格。',
    'nine-palace': '按九宫八门/三式盘式以代码绘九宫盘。',
    calendar: '按十二月、二十四节气以代码绘历法环。',
    alchemy: '按丹炉与周天火候以代码绘丹道图。',
    scripture: '按经题与版框以代码绘经文版式。',
    scroll: '按书名、著录与篇目以代码绘文献书影。',
  };
  return {
    kind,
    label: labels[kind] || labels.scroll,
    glyph: shortGlyph(title, kind === 'talisman' ? 4 : 6),
    note: notes[kind] || notes.scroll,
    terms: pickTerms(kind, body, title),
  };
}

export const COMPANION_KINDS = ['talisman', 'ritual', 'hexagram', 'star', 'compass', 'face', 'palm', 'pillars', 'nine-palace', 'calendar', 'alchemy', 'scripture', 'scroll'];
export const companions = { companionOf, shortGlyph, COMPANION_KINDS };
