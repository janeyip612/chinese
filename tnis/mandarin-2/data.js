// Mandarin II learning map — content data.
// Sources: Notion "Word list - Mandarin Exploration" (last year), Study Guides 1–2 (2025),
// Notion "Word list - Mandarin II Unit 1", Weeks 6–12 lesson plans (Notion, authoritative over Quizlet files).
// Semester 2: Notion "Mandarin II 下学期学习地图 · 全景 + 第 1–2 周" (Jane, 2026-12-18).
// Word format: "汉字|pinyin|English". Frame tokens: "汉字|pinyin" fixed, or {s:[...], link:i} slot.
// A slot with link:i always takes the same option index as slot i.
// Semester 1 version (as it was at the end of Semester 1): iCloud Lehu/TNIS/Learning Map Backups/mandarin-2_sem1-end_2026-12-18.

// ───────── Semester 2 calendar (TNIS academic calendar 2026–27) ─────────
// The map works out the week from today's date: no weekly number to change.
// Each teaching week starts on a Monday. Weeks skip the Tết holiday, mid-term assessments, spring break and exams.
const TERM = {
  name: "Semester 2", zh: "下学期", start: "2027-01-04", end: "2027-05-28",
  weeks: [
    { n: 1, from: "2027-01-04" }, { n: 2, from: "2027-01-11" }, { n: 3, from: "2027-01-18" }, { n: 4, from: "2027-01-25" },
    { n: 5, from: "2027-02-15" }, { n: 6, from: "2027-02-22" }, { n: 7, from: "2027-03-01", note: "Mid-term review" },
    { n: 8, from: "2027-03-15" }, { n: 9, from: "2027-03-22" }, { n: 10, from: "2027-03-29" }, { n: 11, from: "2027-04-05" },
    { n: 12, from: "2027-04-12" }, { n: 13, from: "2027-04-19" }, { n: 14, from: "2027-05-17" }, { n: 15, from: "2027-05-24", note: "Last week" },
  ],
  breaks: [
    { from: "2027-02-01", to: "2027-02-12", name: "Tết holiday", zh: "春节假期" },
    { from: "2027-03-08", to: "2027-03-12", name: "Mid-term assessments", zh: "期中评估" },
    { from: "2027-04-26", to: "2027-04-30", name: "Spring break", zh: "春假" },
    { from: "2027-05-03", to: "2027-05-14", name: "Semester 2 exams", zh: "期末考试" },
  ],
};
// ───────── Which stations are open (Jane, 2026-12-18) ─────────
// Jane decides every Friday at lesson planning, following the fastest class.
// upto = the newest open station (every station before it is open too). It still needs its words added to open.
// from = optional: the day "upto" itself opens (for example next Monday). Leave "" to open it at once.
// The "opens" dates in the stations are only the plan: students see "Planned: week of …".
// Example for the Friday before Week 2: { upto: "r2", from: "2027-01-11" }
const UNLOCK = { upto: "r1", from: "2027-01-04" };

// Not used any more: the week now comes from TERM and today's date. Kept so older code never breaks.
const CURRENT_WEEK = 0;

// Daily review focus. auto: true = this week's station and the two before it (works out by itself).
// To choose by hand: auto: false, stations: ["r2", "r1"], why: "…".
const FOCUS = { auto: true, stations: [], why: "" };

// ───────── teacher settings (not shown to students) ─────────
// MODE "review": before exams. An item is learned when the FIRST try of the day is right
//   (a pinyin hint is fine: the exam paper has pinyin; a retry is not).
// MODE "learn": during the term. An item is learned when it is right on two different days.
const MODE = "learn";
// Semester 1 final exam (finished 9 December 2026). Only used in "review" mode; replace it before the Semester 2 exams.
const EXAM = {
  name: "Final exam", date: "2026-12-09",
  // Exam day (Jane, 2026-12-04): 10iA, Wednesday 9 December, periods 7–9, room O306.
  classes: {
    "Mandarin II": { day: "2026-12-09", when: "Wednesday 9 December, periods 7–9", label: "10iA" },
    "10iA": { day: "2026-12-09", when: "Wednesday 9 December, periods 7–9", label: "10iA" },
  },
  room: "O306",
  weights: [
    { from: 1, to: 8, weight: 35 },
    { from: 10, to: 16, weight: 65 },
  ],
  units: [
    { label: "Unit 1 · Reconnect & people", zh: "回归与人物", stations: ["u1", "u2", "u3"] },
    { label: "Unit 2 · School life & feelings", zh: "校园生活与情绪", stations: ["c1", "c2"] },
    { label: "Unit 3 · Community, shopping & opinions", zh: "社区、购物与观点", stations: ["c3", "d1", "d2", "d3", "d4", "d5", "d6"] },
  ],
};
// Auto-save to the school's Google Sheet (Jane, 2026-11-27). Fill in both after the one-time setup;
// leave them empty and the map works as before (students press Send to teacher).
const SYNC = {
  url: "https://script.google.com/macros/s/AKfycbyFqt9SCjGI9TfzADZlhcLkPEqwnnFQoUqjEHb2k_Ku-X4n1oICP63cVSsOslhSh4p5/exec",      // Apps Script web app URL (Deploy → Web app), ends with /exec
  clientId: "814688669600-1qh85snv7mqjuc5n2iklpn7gdujad97l.apps.googleusercontent.com", // Google Cloud → Credentials → OAuth client ID (Web), ends with .apps.googleusercontent.com
  domain: "truenorth.edu.vn",
  // Extra learning data (Jane, 2026-12-18): pages opened, sounds played, sets started, answers by skill, Core and Gold apart.
  // The map keeps it on the student's computer and sends the last 7 days with every save (tab "Mandarin II · Activity by day").
  // Safe with the old Code.gs too: it ignores what it doesn't know. false = don't send.
  extra: true,
};
// Final week plan (Jane, 2026-11-27): newest unit to oldest, 90% ready by Friday.
// units = what to review today, test = today's test (first unit first; the next ones top it up to 10),
// target = class goal for "ready" by the end of the day. Numbers are EXAM.units positions (0 = Unit 1, 1 = Unit 2, 2 = Unit 3).
// The daily-test average is the Mandarin II F5 score.
const PLAN = {
  "2026-11-30": { units: [2], test: [2], target: 30 },
  "2026-12-01": { units: [2], test: [2], target: 60 },
  "2026-12-02": { units: [1], test: [1, 2], target: 72 },
  "2026-12-03": { units: [0], test: [0, 1, 2], target: 90 },
  "2026-12-04": { units: [0, 1, 2], test: [2, 1, 0], target: 90 },
};
// HSK route (Jane, 2026-11-20, back in Semester 2): every HSK 1–2 word has a place on the map (hsk.js + station b0).

const ZONES = [
  { id: "y", name: "Last year", zh: "去年的基础", color: "--line-y" },
  { id: "u1", name: "Unit 1 · People", zh: "人物", color: "--line-u1" },
  { id: "c2", name: "School life & feelings", zh: "校园生活与情绪", color: "--line-c2" },
  { id: "c3", name: "Community & places", zh: "社区", color: "--line-c3" },
  // Semester 2 (Jane, 2026-12-18): the whole term is on the map from day 1. A station opens on its date
  // once its content is added; until then students see only its title, what they will be able to do, and its new grammar.
  { id: "r", name: "Fresh start", zh: "重新出发", color: "--line-r", term: 2 },
  { id: "c4", name: "New Year", zh: "过年了", color: "--line-c4", term: 2 },
  { id: "k", name: "At the clinic", zh: "小小诊所", color: "--line-k", term: 2 },
  { id: "c5", name: "Let's travel", zh: "去旅行", color: "--line-c5", term: 2 },
  { id: "c6", name: "Our newsroom", zh: "我的新闻台", color: "--line-c6", term: 2 },
];

const STATIONS = [
  // ───────── Last year ─────────
  {
    id: "y1", zone: "y", week: 0, title: "时间与日期", en: "Time & dates", when: "Last year · L1–3",
    words: [
      "你好|nǐ hǎo|hello", "再见|zàijiàn|goodbye", "谢谢|xièxie|thank you", "对不起|duìbuqǐ|sorry",
      "没关系|méi guānxi|it doesn't matter", "不客气|bú kèqi|you're welcome", "请|qǐng|please; to invite",
      "零|líng|zero", "百|bǎi|hundred", "千|qiān|thousand", "万|wàn|ten thousand", "两|liǎng|two (before a measure word)",
      "几|jǐ|how many; which (number)", "年|nián|year", "月|yuè|month", "号|hào|date; number", "星期|xīngqī|week; day of the week",
      "今天|jīntiān|today", "昨天|zuótiān|yesterday", "明天|míngtiān|tomorrow", "生日|shēngrì|birthday",
      "早上|zǎoshang|early morning", "上午|shàngwǔ|morning (before noon)", "中午|zhōngwǔ|noon", "下午|xiàwǔ|afternoon",
      "晚上|wǎnshang|evening", "现在|xiànzài|now", "点|diǎn|o'clock", "分|fēn|minute", "半|bàn|half", "一刻|yí kè|a quarter (15 minutes)",
    ],
    frames: [
      { q: "现在几点？|Xiànzài jǐ diǎn?|What time is it now?",
        t: ["现在|xiànzài", { s: ["三点|sān diǎn", "八点半|bā diǎn bàn", "两点一刻|liǎng diǎn yí kè", "十点零五分|shí diǎn líng wǔ fēn"] }, "。|."],
        ex: "现在两点半。|Xiànzài liǎng diǎn bàn.|It's half past two." },
      { q: "今天几月几号？|Jīntiān jǐ yuè jǐ hào?|What's the date today?",
        t: ["今天|jīntiān", { s: ["十一|shíyī", "十二|shí'èr", "一|yī"] }, "月|yuè", { s: ["五|wǔ", "二十|èrshí", "三十|sānshí"] }, "号|hào", "，|,", "星期|xīngqī", { s: ["一|yī", "三|sān", "六|liù"] }, "。|."],
        ex: "今天十一月二号，星期一。|Jīntiān shíyī yuè èr hào, xīngqīyī.|Today is Monday, 2 November." },
    ],
    fill: [
      { q: "两点___（2:15）", o: ["一刻", "半", "分", "点"], a: 0, en: "quarter past two" },
      { q: "现在___点？", o: ["几", "什么", "哪", "谁"], a: 0, en: "What time is it now?" },
    ],
    tip: "Big to small: 年 → 月 → 号 → 星期 → 点 → 分. Like Vietnamese and Korean, the hour comes before the minutes.",
  },
  {
    id: "y2", zone: "y", week: 0, title: "我和我的家", en: "Me & my family", when: "Last year · L4–5",
    words: [
      "我|wǒ|I; me", "你|nǐ|you", "他|tā|he; him", "她|tā|she; her", "我们|wǒmen|we; us", "你们|nǐmen|you (plural)", "他们|tāmen|they; them",
      "名字|míngzi|name", "叫|jiào|to be called", "岁|suì|years old", "年级|niánjí|grade (school year)",
      "小学生|xiǎoxuéshēng|primary school student", "中学生|zhōngxuéshēng|secondary school student", "大学生|dàxuéshēng|university student",
      "家|jiā|home; family", "家人|jiārén|family members", "口|kǒu|(measure word for family members)",
      "爸爸|bàba|dad", "妈妈|māma|mum", "哥哥|gēge|older brother", "姐姐|jiějie|older sister", "弟弟|dìdi|younger brother", "妹妹|mèimei|younger sister",
      "爷爷|yéye|grandpa (dad's dad)", "奶奶|nǎinai|grandma (dad's mum)", "外公|wàigōng|grandpa (mum's dad)", "外婆|wàipó|grandma (mum's mum)",
      "朋友|péngyou|friend", "同学|tóngxué|classmate", "谁|shéi|who", "什么|shénme|what", "吗|ma|(question word at the end)",
      "和|hé|and", "也|yě|also; too", "不|bù|not; no", "有|yǒu|to have; there is", "没有|méiyǒu|not have; there isn't",
      "这|zhè|this", "那|nà|that",
    ],
    frames: [
      { q: "你叫什么名字？|Nǐ jiào shénme míngzi?|What's your name?",
        t: [{ s: ["我|wǒ", "他|tā", "她|tā"] }, "叫|jiào", { s: ["安安|Ān'an", "小美|Xiǎoměi", "大明|Dàmíng"] }, "，|,", "今年|jīnnián", { s: ["十四|shísì", "十五|shíwǔ", "十六|shíliù"] }, "岁|suì", "。|."],
        ex: "我叫小美，今年十五岁。|Wǒ jiào Xiǎoměi, jīnnián shíwǔ suì.|My name is Xiaomei. I'm 15." },
      { q: "你家有几口人？|Nǐ jiā yǒu jǐ kǒu rén?|How many people are in your family?",
        t: [{ s: ["我家|wǒ jiā", "他家|tā jiā", "她家|tā jiā"] }, "有|yǒu", { s: ["三|sān", "四|sì", "五|wǔ"] }, "口人|kǒu rén", "。|."],
        ex: "我家有四口人。|Wǒ jiā yǒu sì kǒu rén.|There are four people in my family." },
      { q: "你有哥哥吗？|Nǐ yǒu gēge ma?|Do you have an older brother?",
        t: [{ s: ["我|wǒ", "他|tā", "她|tā"] }, { s: ["有一个哥哥|yǒu yí ge gēge", "有两个妹妹|yǒu liǎng ge mèimei", "没有弟弟|méiyǒu dìdi"] }, "。|."],
        ex: "我没有弟弟。|Wǒ méiyǒu dìdi.|I don't have a younger brother." },
    ],
    fill: [
      { q: "我家___四口人。", o: ["有", "是", "在", "叫"], a: 0, en: "There are four people in my family." },
      { q: "你叫___名字？", o: ["什么", "谁", "几", "吗"], a: 0, en: "What's your name?" },
    ],
  },
  {
    id: "y3", zone: "y", week: 0, title: "长什么样？", en: "What do they look like?", when: "Last year · L6",
    words: [
      "眼睛|yǎnjing|eye", "鼻子|bízi|nose", "嘴巴|zuǐba|mouth", "耳朵|ěrduo|ear", "脸|liǎn|face", "头|tóu|head", "头发|tóufa|hair",
      "手|shǒu|hand", "脚|jiǎo|foot", "大|dà|big", "小|xiǎo|small", "长|cháng|long", "短|duǎn|short (length)",
      "高|gāo|tall", "矮|ǎi|short (height)", "胖|pàng|chubby", "瘦|shòu|thin", "很|hěn|very",
    ],
    frames: [
      { q: "他长什么样？|Tā zhǎng shénme yàng?|What does he look like?",
        t: [{ s: ["他|tā", "她|tā", "我妹妹|wǒ mèimei"] }, "有|yǒu", { s: ["大|dà", "小|xiǎo"] }, { s: ["眼睛|yǎnjing", "耳朵|ěrduo", "嘴巴|zuǐba"] }, "。|."],
        ex: "她有大眼睛。|Tā yǒu dà yǎnjing.|She has big eyes." },
      { q: "他的头发长吗？|Tā de tóufa cháng ma?|Is his hair long?",
        t: [{ s: ["他|tā", "她|tā", "我哥哥|wǒ gēge"] }, "的|de", "头发|tóufa", "很|hěn", { s: ["长|cháng", "短|duǎn"] }, "。|."],
        ex: "我哥哥的头发很短。|Wǒ gēge de tóufa hěn duǎn.|My older brother's hair is short." },
      { q: "他高吗？|Tā gāo ma?|Is he tall?",
        t: [{ s: ["他|tā", "她|tā", "我爸爸|wǒ bàba"] }, "不|bù", { s: ["高|gāo", "胖|pàng"] }, "也不|yě bù", { s: ["矮|ǎi", "瘦|shòu"], link: 1 }, "。|."],
        ex: "他不胖也不瘦。|Tā bú pàng yě bú shòu.|He's neither chubby nor thin." },
    ],
    fill: [
      { q: "她___什么样？", o: ["长", "是", "有", "叫"], a: 0, en: "What does she look like?" },
    ],
  },
  {
    id: "y4", zone: "y", week: 0, title: "国家与语言", en: "Countries & languages", when: "Last year · L7–8",
    words: [
      "中国|Zhōngguó|China", "越南|Yuènán|Vietnam", "美国|Měiguó|USA", "英国|Yīngguó|UK", "韩国|Hánguó|Korea", "日本|Rìběn|Japan",
      "人|rén|person", "哪|nǎ|which", "哪儿|nǎr|where", "住|zhù|to live", "在|zài|at; in", "出生|chūshēng|to be born", "长大|zhǎngdà|to grow up",
      "会|huì|can; know how to", "说|shuō|to speak; to say", "汉语|Hànyǔ|Chinese (language)", "英语|Yīngyǔ|English (language)",
      "韩语|Hányǔ|Korean (language)", "越南语|Yuènányǔ|Vietnamese (language)", "日语|Rìyǔ|Japanese (language)",
      "语言|yǔyán|language", "外语|wàiyǔ|foreign language", "一点儿|yìdiǎnr|a little",
    ],
    frames: [
      { q: "你是哪国人？|Nǐ shì nǎ guó rén?|Where are you from?",
        t: [{ s: ["我|wǒ", "他|tā", "我朋友|wǒ péngyou"] }, "是|shì", { s: ["越南|Yuènán", "韩国|Hánguó", "日本|Rìběn", "美国|Měiguó"] }, "人|rén", "。|."],
        ex: "我是韩国人。|Wǒ shì Hánguó rén.|I'm Korean." },
      { q: "你在哪儿出生？|Nǐ zài nǎr chūshēng?|Where were you born?",
        t: [{ s: ["我|wǒ", "她|tā", "我妈妈|wǒ māma"] }, "在|zài", { s: ["越南|Yuènán", "韩国|Hánguó", "中国|Zhōngguó"] }, { s: ["出生|chūshēng", "长大|zhǎngdà"] }, "。|."],
        ex: "她在越南长大。|Tā zài Yuènán zhǎngdà.|She grew up in Vietnam." },
      { q: "你会说什么语言？|Nǐ huì shuō shénme yǔyán?|What languages can you speak?",
        t: [{ s: ["我|wǒ", "我妈妈|wǒ māma", "他们|tāmen"] }, "会说|huì shuō", { s: ["一点儿汉语|yìdiǎnr Hànyǔ", "英语和韩语|Yīngyǔ hé Hányǔ", "越南语|Yuènányǔ"] }, "。|."],
        ex: "我会说一点儿汉语。|Wǒ huì shuō yìdiǎnr Hànyǔ.|I can speak a little Chinese." },
    ],
    fill: [
      { q: "你是___国人？", o: ["哪", "什么", "几", "谁"], a: 0, en: "Which country are you from?" },
      { q: "我___说一点儿汉语。", o: ["会", "是", "在", "有"], a: 0, en: "I can speak a little Chinese." },
      { q: "你住___哪儿？", o: ["在", "是", "有", "去"], a: 0, en: "Where do you live?" },
    ],
  },
  {
    id: "y5", zone: "y", week: 0, title: "工作与学校", en: "Work & school", when: "Last year · L9",
    words: [
      "工作|gōngzuò|job; to work", "上班|shàngbān|to go to work", "下班|xiàbān|to finish work", "上学|shàngxué|to go to school",
      "出差|chūchāi|to go on a business trip", "忙|máng|busy", "老师|lǎoshī|teacher", "医生|yīshēng|doctor", "律师|lǜshī|lawyer",
      "学校|xuéxiào|school", "医院|yīyuàn|hospital", "做|zuò|to do; to make", "时间|shíjiān|time",
    ],
    frames: [
      { q: "你爸爸做什么工作？|Nǐ bàba zuò shénme gōngzuò?|What does your dad do?",
        t: [{ s: ["我爸爸|wǒ bàba", "我妈妈|wǒ māma", "他|tā"] }, "是|shì", { s: ["医生|yīshēng", "老师|lǎoshī", "律师|lǜshī"] }, "。|."],
        ex: "我妈妈是医生。|Wǒ māma shì yīshēng.|My mum is a doctor." },
      { q: "A 不 A？|A bù A?|Yes-or-no question",
        t: [{ s: ["你|nǐ", "你妈妈|nǐ māma", "你哥哥|nǐ gēge"] }, { s: ["忙不忙|máng bu máng", "是不是老师|shì bu shì lǎoshī", "会不会说英语|huì bu huì shuō Yīngyǔ"] }, "？|?"],
        ex: "你妈妈忙不忙？|Nǐ māma máng bu máng?|Is your mum busy?" },
    ],
    fill: [
      { q: "我妈妈在医院___。", o: ["上班", "上学", "出生", "是"], a: 0, en: "My mum works at a hospital." },
      { q: "你做___工作？", o: ["什么", "谁", "哪儿", "几"], a: 0, en: "What job do you do?" },
    ],
  },
  {
    id: "y6", zone: "y", week: 0, title: "交通与电话", en: "Transport & phone numbers", when: "Last year · L10",
    words: [
      "怎么|zěnme|how", "去|qù|to go", "坐|zuò|to sit; to take (a bus, train…)", "骑|qí|to ride", "开|kāi|to drive; to open",
      "车|chē|vehicle; car", "校车|xiàochē|school bus", "公共汽车|gōnggòng qìchē|bus", "出租车|chūzūchē|taxi", "火车|huǒchē|train",
      "飞机|fēijī|plane", "船|chuán|boat", "地铁|dìtiě|subway; metro", "自行车|zìxíngchē|bicycle", "走路|zǒulù|to walk",
      "快|kuài|fast", "慢|màn|slow", "贵|guì|expensive", "便宜|piányi|cheap", "因为|yīnwèi|because", "所以|suǒyǐ|so; therefore",
      "路|lù|road", "楼|lóu|building; floor", "电话|diànhuà|telephone", "手机|shǒujī|mobile phone", "号码|hàomǎ|number", "多少|duōshao|how many; how much",
    ],
    frames: [
      { q: "你怎么去学校？|Nǐ zěnme qù xuéxiào?|How do you get to school?",
        t: [{ s: ["我|wǒ", "我哥哥|wǒ gēge", "他们|tāmen"] }, { s: ["坐校车|zuò xiàochē", "坐地铁|zuò dìtiě", "骑自行车|qí zìxíngchē", "走路|zǒulù"] }, "去学校|qù xuéxiào", "。|."],
        ex: "我骑自行车去学校。|Wǒ qí zìxíngchē qù xuéxiào.|I ride a bike to school." },
      { q: "为什么？|Wèishénme?|Why?",
        t: ["因为|yīnwèi", { s: ["出租车很贵|chūzūchē hěn guì", "地铁很快|dìtiě hěn kuài", "我家很近|wǒ jiā hěn jìn"] }, "，|,", "所以|suǒyǐ", "我|wǒ", { s: ["坐公共汽车|zuò gōnggòng qìchē", "坐地铁|zuò dìtiě", "走路去|zǒulù qù"], link: 0 }, "。|."],
        ex: "因为地铁很快，所以我坐地铁。|Yīnwèi dìtiě hěn kuài, suǒyǐ wǒ zuò dìtiě.|The metro is fast, so I take the metro." },
    ],
    fill: [
      { q: "你___去学校？——我坐校车。", o: ["怎么", "什么", "哪", "几"], a: 0, en: "How do you get to school? — By school bus." },
      { q: "你的手机号码是___？", o: ["多少", "几岁", "什么人", "哪儿"], a: 0, en: "What's your phone number?" },
    ],
  },
  {
    id: "y7", zone: "y", week: 0, title: "我的一天", en: "My day", when: "Last year · L13",
    words: [
      "进|jìn|to come in", "喝|hē|to drink", "茶|chá|tea", "水|shuǐ|water", "果汁|guǒzhī|juice",
      "起床|qǐchuáng|to get up", "睡觉|shuìjiào|to sleep", "刷牙|shuāyá|to brush teeth", "洗澡|xǐzǎo|to shower; to bathe",
      "吃饭|chīfàn|to eat a meal", "放学|fàngxué|to finish school", "做作业|zuò zuòyè|to do homework", "玩游戏|wán yóuxì|to play games",
      "看书|kànshū|to read", "每天|měitiān|every day",
    ],
    frames: [
      { q: "你每天几点起床？|Nǐ měitiān jǐ diǎn qǐchuáng?|What time do you get up every day?",
        t: [{ s: ["我|wǒ", "我弟弟|wǒ dìdi", "她|tā"] }, "每天|měitiān", { s: ["早上六点|zǎoshang liù diǎn", "下午三点|xiàwǔ sān diǎn", "晚上十点|wǎnshang shí diǎn"] }, { s: ["起床|qǐchuáng", "放学|fàngxué", "睡觉|shuìjiào"], link: 1 }, "。|."],
        ex: "我每天晚上十点睡觉。|Wǒ měitiān wǎnshang shí diǎn shuìjiào.|I go to bed at 10 every night." },
      { q: "有朋友来你家。|Yǒu péngyou lái nǐ jiā.|A friend comes to your home.",
        t: ["请进|qǐng jìn", "！|!", "请喝|qǐng hē", { s: ["茶|chá", "水|shuǐ", "果汁|guǒzhī"] }, "。|."],
        ex: "请进！请喝茶。|Qǐng jìn! Qǐng hē chá.|Come in! Have some tea." },
    ],
    fill: [
      { q: "我每天晚上十点___。", o: ["睡觉", "起床", "放学", "上学"], a: 0, en: "I go to bed at ten every night." },
    ],
  },
  {
    id: "y8", zone: "y", week: 0, title: "穿衣与爱好", en: "Clothes & hobbies", when: "Last year",
    words: [
      "衣服|yīfu|clothes", "穿|chuān|to wear", "非常|fēicháng|extremely", "红|hóng|red", "白|bái|white", "黑|hēi|black",
      "蓝|lán|blue", "黄|huáng|yellow", "粉|fěn|pink", "衬衫|chènshān|shirt", "裙子|qúnzi|skirt", "裤子|kùzi|trousers", "鞋子|xiézi|shoes",
      "酷|kù|cool", "可爱|kě'ài|cute", "好看|hǎokàn|good-looking; nice", "喜欢|xǐhuan|to like", "看|kàn|to look; to watch; to read",
      "书|shū|book", "电视|diànshì|TV", "电影|diànyǐng|film; movie", "听|tīng|to listen", "跑步|pǎobù|to run",
      "游泳|yóuyǒng|to swim", "打篮球|dǎ lánqiú|to play basketball", "踢足球|tī zúqiú|to play football", "听音乐|tīng yīnyuè|to listen to music",
    ],
    frames: [
      { q: "她穿什么？|Tā chuān shénme?|What is she wearing?",
        t: [{ s: ["她|tā", "我姐姐|wǒ jiějie", "他|tā"] }, "穿|chuān", { s: ["红|hóng", "白|bái", "黑|hēi", "蓝|lán"] }, { s: ["衬衫|chènshān", "裤子|kùzi", "鞋子|xiézi"] }, "。|."],
        ex: "她穿白衬衫。|Tā chuān bái chènshān.|She's wearing a white shirt." },
      { q: "你喜欢什么？|Nǐ xǐhuan shénme?|What do you like?",
        t: [{ s: ["我|wǒ", "我哥哥|wǒ gēge", "我朋友|wǒ péngyou"] }, "喜欢|xǐhuan", { s: ["跑步|pǎobù", "游泳|yóuyǒng", "打篮球|dǎ lánqiú", "看电影|kàn diànyǐng"] }, "，|,", "不喜欢|bù xǐhuan", { s: ["踢足球|tī zúqiú", "看电视|kàn diànshì", "听音乐|tīng yīnyuè"] }, "。|."],
        ex: "我喜欢游泳，不喜欢踢足球。|Wǒ xǐhuan yóuyǒng, bù xǐhuan tī zúqiú.|I like swimming but not football." },
    ],
    fill: [
      { q: "她___白衬衫。", o: ["穿", "看", "喝", "坐"], a: 0, en: "She's wearing a white shirt." },
      { q: "你的鞋子___好看！", o: ["非常", "也不", "比", "都"], a: 0, en: "Your shoes are really nice!" },
    ],
  },

  // ───────── Unit 1 · People (Weeks 2–4) ─────────
  {
    // HSK 1–2 words students already use that were not on the map yet (Jane, 2026-12-18): with these,
    // every one of the 498 HSK 1–2 words has a place on the map, so the HSK route on My progress is exact.
    id: "b0", zone: "y", week: 0, title: "HSK 基础词", en: "HSK basics you already use", when: "Review anytime",
    words: [
      "爱|ài|to love",
      "八|bā|eight",
      "吃|chī|to eat",
      "打电话|dǎdiànhuà|to make a phone call",
      "的|de|'s; of",
      "对|duì|right; correct",
      "多|duō|many",
      "二|èr|two",
      "饭|fàn|meal",
      "个|gè|(general measure word)",
      "国|guó|country",
      "还|hái|still; also",
      "好吃|hǎochī|tasty",
      "回|huí|to return",
      "今年|jīnnián|this year",
      "九|jiǔ|nine",
      "可以|kěyǐ|can",
      "来|lái|to come",
      "了|le|(done; change)",
      "六|liù|six",
      "们|men|(plural: 我们)",
      "米饭|mǐfàn|rice",
      "哪里|nǎlǐ|where",
      "那个|nàge|that one",
      "那里|nàlǐ|there",
      "那儿|nàr|there",
      "呢|ne|(…and you? / doing now)",
      "能|néng|can",
      "牛奶|niúnǎi|milk",
      "苹果|píngguǒ|apple",
      "七|qī|seven",
      "请问|qǐngwèn|excuse me",
      "认识|rènshi|to know",
      "日|rì|day (in dates)",
      "三|sān|three",
      "上课|shàngkè|to go to class",
      "十|shí|ten",
      "时候|shíhou|time",
      "是|shì|to be",
      "四|sì|four",
      "太|tài|too",
      "天|tiān|day; sky",
      "玩|wán|to play",
      "晚饭|wǎnfàn|dinner",
      "喂|wèi|hello? (on the phone)",
      "问|wèn|to ask",
      "问题|wèntí|question",
      "五|wǔ|five",
      "午饭|wǔfàn|lunch",
      "下课|xiàkè|to finish class",
      "想|xiǎng|to want to; to think",
      "写|xiě|to write",
      "星期天|xīngqītiān|Sunday",
      "学|xué|to learn",
      "学生|xuéshēng|student",
      "学习|xuéxí|to learn",
      "要|yào|to want; to need",
      "一|yī|one",
      "椅子|yǐzi|chair",
      "再|zài|again",
      "早饭|zǎofàn|breakfast",
      "这个|zhège|this one",
      "这里|zhèlǐ|here",
      "这儿|zhèr|here",
      "知道|zhīdào|to know",
      "中文|Zhōngwén|Chinese language",
      "汉字|Hànzì|Chinese character",
      "桌子|zhuōzi|table",
      "字|zì|character",
      "白色|báisè|white",
      "本子|běnzi|notebook",
      "笔|bǐ|pen",
      "打|dǎ|to play (a ball game); to hit",
      "但是|dànshì|but",
      "黑色|hēisè|black",
      "红色|hóngsè|red",
      "教室|jiàoshì|classroom",
      "快乐|kuàilè|happy",
      "篮球|lánqiú|basketball",
      "绿色|lǜsè|green",
      "门|mén|door",
      "球|qiú|ball",
      "书包|shūbāo|schoolbag",
      "虽然|suīrán|although",
      "踢|tī|to kick",
      "外国|wàiguó|foreign country",
      "颜色|yánsè|color",
      "右|yòu|right",
      "足球|zúqiú|soccer",
      "左|zuǒ|left",
    ],
    frames: [],
    tip: "You know most of these already. Practise them once: every word you learn here counts towards HSK 1 and HSK 2.",
  },
  {
    id: "u1", zone: "u1", week: 2, title: "外貌与比较", en: "Looks & comparing", when: "Week 2",
    words: [
      "聪明|cōngmíng|smart", "友好|yǒuhǎo|friendly", "漂亮|piàoliang|pretty", "帅|shuài|handsome",
      "比|bǐ|than; to compare", "长发|cháng fà|long hair", "短发|duǎn fà|short hair", "个子|gèzi|height; build",
    ],
    review: ["高", "矮", "胖", "瘦"],
    frames: [
      { q: "谁高？|Shéi gāo?|Who is taller?",
        t: [{ s: ["我|wǒ", "我哥哥|wǒ gēge", "他|tā"] }, "比|bǐ", { s: ["你|nǐ", "我姐姐|wǒ jiějie", "她|tā"] }, { s: ["高|gāo", "矮|ǎi", "瘦|shòu", "聪明|cōngmíng"] }, "。|."],
        ex: "我哥哥比我高。|Wǒ gēge bǐ wǒ gāo.|My older brother is taller than me." },
    ],
    errors: [
      { ok: "我比你高。", bad: ["我比你很高。"], tip: "No 很 after 比." },
    ],
    fill: [
      { q: "哥哥___我高。", o: ["比", "很", "又", "也"], a: 0, en: "My older brother is taller than me." },
    ],
  },
  {
    id: "u2", zone: "u1", week: 3, title: "性格（一）", en: "Personality 1", when: "Week 3",
    words: ["热情|rèqíng|warm; enthusiastic", "害羞|hàixiū|shy", "努力|nǔlì|hard-working", "懒|lǎn|lazy", "诚实|chéngshí|honest", "幽默|yōumò|humorous"],
    frames: [
      { q: "虽然……但是……|suīrán… dànshì…|although … (still) …",
        t: [{ s: ["他|tā", "她|tā", "我朋友|wǒ péngyou"] }, "虽然|suīrán", { s: ["很害羞|hěn hàixiū", "有一点儿懒|yǒu yìdiǎnr lǎn", "不高|bù gāo"] }, "，|,", "但是|dànshì", { s: ["很聪明|hěn cōngmíng", "很幽默|hěn yōumò", "很努力|hěn nǔlì"] }, "。|."],
        ex: "他虽然很害羞，但是很幽默。|Tā suīrán hěn hàixiū, dànshì hěn yōumò.|He's shy, but he's funny." },
    ],
    errors: [
      { ok: "她虽然不高，但是很努力。", bad: ["她虽然不高，所以很努力。"], tip: "虽然 goes with 但是. 因为 goes with 所以." },
    ],
    fill: [
      { q: "他虽然很害羞，___很幽默。", o: ["但是", "所以", "因为", "也"], a: 0, en: "He's shy, but he's funny." },
    ],
  },
  {
    id: "u3", zone: "u1", week: 4, title: "性格（二）", en: "Personality 2", when: "Week 4",
    words: ["随和|suíhe|easy-going", "细心|xìxīn|careful", "开朗|kāilǎng|cheerful; outgoing", "善良|shànliáng|kind-hearted", "活泼|huópō|lively", "固执|gùzhí|stubborn"],
    frames: [
      { q: "又……又……|yòu… yòu…|both … and …",
        t: [{ s: ["她|tā", "我妹妹|wǒ mèimei", "他|tā"] }, "又|yòu", { s: ["聪明|cōngmíng", "活泼|huópō", "高|gāo"] }, "又|yòu", { s: ["细心|xìxīn", "善良|shànliáng", "帅|shuài"] }, "。|."],
        ex: "她又聪明又细心。|Tā yòu cōngmíng yòu xìxīn.|She's smart and careful." },
      { q: "不……也不……|bù… yě bù…|neither … nor …",
        t: [{ s: ["他|tā", "我哥哥|wǒ gēge"] }, "不|bù", { s: ["懒|lǎn", "胖|pàng"] }, "也不|yě bù", { s: ["固执|gùzhí", "矮|ǎi"], link: 1 }, "。|."],
        ex: "他不懒也不固执。|Tā bù lǎn yě bú gùzhí.|He's neither lazy nor stubborn." },
      { q: "看起来……其实……|kàn qǐlai… qíshí…|looks … but actually …",
        t: [{ s: ["他|tā", "她|tā", "我同学|wǒ tóngxué"] }, "看起来|kàn qǐlai", { s: ["很害羞|hěn hàixiū", "很酷|hěn kù", "不友好|bù yǒuhǎo"] }, "，|,", "其实|qíshí", { s: ["很开朗|hěn kāilǎng", "很可爱|hěn kě'ài", "很热情|hěn rèqíng"] }, "。|."],
        ex: "他看起来很害羞，其实很开朗。|Tā kàn qǐlai hěn hàixiū, qíshí hěn kāilǎng.|He looks shy, but he's actually outgoing." },
    ],
    errors: [
      { ok: "他又高又聪明。", bad: ["他又很高又很聪明。"], tip: "No 很 inside 又……又……." },
    ],
    fill: [
      { q: "她___聪明又细心。", o: ["又", "也", "很", "比"], a: 0, en: "She's smart and careful." },
    ],
  },

  // ───────── C2 · School life & feelings (Weeks 6–10) ─────────
  {
    id: "c1", zone: "c2", week: 6, title: "学校科目", en: "School subjects", when: "Week 6",
    words: [
      "数学|shùxué|maths", "科学|kēxué|science", "历史|lìshǐ|history", "体育|tǐyù|PE", "作业|zuòyè|homework",
      "考试|kǎoshì|exam; test", "成绩|chéngjì|grade; score", "课|kè|class; lesson", "都|dōu|all; both", "一起|yìqǐ|together",
    ],
    review: ["老师", "同学", "也"],
    frames: [
      { q: "也|yě|also",
        t: [{ s: ["我|wǒ", "我朋友|wǒ péngyou"] }, "喜欢|xǐhuan", { s: ["数学课|shùxué kè", "历史课|lìshǐ kè", "体育课|tǐyù kè"] }, "，|,", { s: ["他|tā", "我同学|wǒ tóngxué"] }, "也喜欢|yě xǐhuan", "。|."],
        ex: "我喜欢历史课，他也喜欢。|Wǒ xǐhuan lìshǐ kè, tā yě xǐhuan.|I like history, and so does he." },
      { q: "都 / 一起|dōu / yìqǐ|all / together",
        t: [{ s: ["我们|wǒmen", "我和我朋友|wǒ hé wǒ péngyou"] }, { s: ["都|dōu", "一起|yìqǐ"] }, { s: ["做作业|zuò zuòyè", "上体育课|shàng tǐyù kè", "去学校|qù xuéxiào"] }, "。|."],
        ex: "我们一起做作业。|Wǒmen yìqǐ zuò zuòyè.|We do homework together." },
    ],
    errors: [
      { ok: "我们都喜欢数学。", bad: ["我们喜欢都数学。", "都我们喜欢数学。"], tip: "都 and 也 go right before the verb." },
    ],
    fill: [
      { q: "我和我朋友___喜欢体育课。", o: ["都", "很", "比", "又"], a: 0, en: "My friend and I both like PE." },
    ],
  },
  {
    id: "c2", zone: "c2", week: 7, title: "心情", en: "Feelings", when: "Week 7",
    words: ["高兴|gāoxìng|happy", "开心|kāixīn|happy; joyful", "难过|nánguò|sad", "紧张|jǐnzhāng|nervous", "有趣|yǒuqù|interesting; fun", "无聊|wúliáo|boring"],
    frames: [
      { q: "先……再……然后……|xiān… zài… ránhòu…|first … then … after that …",
        t: [{ s: ["我|wǒ", "我们|wǒmen"] }, "先|xiān", { s: ["吃饭|chīfàn", "做作业|zuò zuòyè"] }, "，|,", "再|zài", { s: ["洗澡|xǐzǎo", "看书|kànshū"] }, "，|,", "然后|ránhòu", { s: ["睡觉|shuìjiào", "玩游戏|wán yóuxì"] }, "。|."],
        ex: "我先做作业，再看书，然后睡觉。|Wǒ xiān zuò zuòyè, zài kànshū, ránhòu shuìjiào.|First I do homework, then I read, then I go to bed." },
      { q: "为什么很紧张？|Wèishénme hěn jǐnzhāng?|Why so nervous?",
        t: [{ s: ["我|wǒ", "他|tā"] }, "今天很|jīntiān hěn", { s: ["紧张|jǐnzhāng", "高兴|gāoxìng", "难过|nánguò"] }, "，|,", "因为|yīnwèi", { s: ["明天有考试|míngtiān yǒu kǎoshì", "成绩很好|chéngjì hěn hǎo", "朋友不在|péngyou bú zài"], link: 1 }, "。|."],
        ex: "我今天很紧张，因为明天有考试。|Wǒ jīntiān hěn jǐnzhāng, yīnwèi míngtiān yǒu kǎoshì.|I'm nervous today because there's a test tomorrow." },
    ],
    fill: [
      { q: "我先吃饭，___做作业。", o: ["再", "也", "都", "比"], a: 0, en: "First I eat, then I do homework." },
      { q: "历史课很___，我很喜欢。", o: ["有趣", "无聊", "难过", "紧张"], a: 0, en: "History is interesting. I like it a lot." },
    ],
  },
  {
    id: "c3", zone: "c2", week: 10, title: "名字的意思", en: "What a name means", when: "Week 10",
    words: ["意思|yìsi|meaning", "代表|dàibiǎo|to stand for", "希望|xīwàng|to hope", "选|xuǎn|to choose", "印章|yìnzhāng|name seal", "姓|xìng|surname; to be surnamed"],
    frames: [
      { q: "你姓什么？|Nǐ xìng shénme?|What's your surname?",
        t: [{ s: ["我|wǒ", "他|tā", "她|tā"] }, "姓|xìng", { s: ["林|Lín", "王|Wáng", "李|Lǐ"] }, "，|,", "叫|jiào", { s: ["林海|Lín Hǎi", "王明|Wáng Míng", "李小美|Lǐ Xiǎoměi"], link: 1 }, "。|."],
        ex: "我姓林，叫林海。|Wǒ xìng Lín, jiào Lín Hǎi.|My surname is Lin; my name is Lin Hai." },
      { q: "我希望……|wǒ xīwàng…|I hope …",
        t: [{ s: ["我|wǒ", "我妈妈|wǒ māma"] }, "希望|xīwàng", { s: ["我很努力|wǒ hěn nǔlì", "我成绩很好|wǒ chéngjì hěn hǎo", "明天不忙|míngtiān bù máng"] }, "。|."],
        ex: "我希望我成绩很好。|Wǒ xīwàng wǒ chéngjì hěn hǎo.|I hope I get good grades." },
    ],
    fill: [
      { q: "你的名字是什么___？", o: ["意思", "代表", "希望", "印章"], a: 0, en: "What does your name mean?" },
    ],
    tip: "Parts carry meaning: 氵 is about water (海, 江), 木 is about trees (林), 心/忄 is about feelings (想, 快).",
  },

  // ───────── C3a · Community (Weeks 11–13) ─────────
  {
    id: "d1", zone: "c3", week: 11, title: "我家附近", en: "Around my home", when: "Week 11",
    words: [
      "地方|dìfang|place", "附近|fùjìn|nearby", "商店|shāngdiàn|shop", "超市|chāoshì|supermarket", "银行|yínháng|bank",
      "商场|shāngchǎng|shopping mall", "饭馆|fànguǎn|restaurant", "图书馆|túshūguǎn|library", "公园|gōngyuán|park",
    ],
    review: ["医院", "哪儿"],
    youzai: true,
    frames: [
      { q: "银行在哪儿？|Yínháng zài nǎr?|Where is the bank?",
        t: [{ s: ["银行|yínháng", "超市|chāoshì", "图书馆|túshūguǎn"] }, "在|zài", { s: ["学校|xuéxiào", "我家|wǒ jiā"] }, "附近|fùjìn", "。|."],
        ex: "银行在学校附近。|Yínháng zài xuéxiào fùjìn.|The bank is near the school." },
      { q: "你家附近有什么？|Nǐ jiā fùjìn yǒu shénme?|What's near your home?",
        t: [{ s: ["我家|wǒ jiā", "学校|xuéxiào"] }, "附近|fùjìn", { s: ["有|yǒu", "没有|méiyǒu"] }, { s: ["一个公园|yí ge gōngyuán", "一个超市|yí ge chāoshì", "商场|shāngchǎng"] }, "。|."],
        ex: "我家附近有一个公园。|Wǒ jiā fùjìn yǒu yí ge gōngyuán.|There's a park near my home." },
      { q: "去哪儿做什么？|Qù nǎr zuò shénme?|Go where to do what?",
        t: ["我去|wǒ qù", { s: ["图书馆|túshūguǎn", "饭馆|fànguǎn", "公园|gōngyuán"] }, { s: ["看书|kànshū", "吃饭|chīfàn", "跑步|pǎobù"], link: 0 }, "。|."],
        ex: "我去图书馆看书。|Wǒ qù túshūguǎn kànshū.|I go to the library to read." },
    ],
    errors: [
      { ok: "学校附近有银行。", bad: ["学校附近在银行。"], tip: "Place first → 有. Thing first → 在." },
    ],
    fill: [
      { q: "我家附近___一个超市。", o: ["有", "在", "是", "去"], a: 0, en: "There's a supermarket near my home." },
      { q: "银行___学校附近。", o: ["在", "有", "是", "去"], a: 0, en: "The bank is near the school." },
    ],
    tip: "钅 is about metal and money (银, 钱). 饣 is about food (饭, 馆). 土 is about ground and places (场, 地). Don't mix up 银 and 很.",
  },
  {
    id: "d2", zone: "c3", week: 12, title: "怎么走？", en: "Finding the way", when: "Week 12",
    words: [
      "前面|qiánmiàn|in front", "后面|hòumiàn|behind", "左边|zuǒbian|left side", "右边|yòubian|right side",
      "旁边|pángbiān|next to", "对面|duìmiàn|opposite; across from", "离|lí|(distance) from", "远|yuǎn|far",
      "近|jìn|near", "往|wǎng|towards", "走|zǒu|to walk; to go", "拐|guǎi|to turn",
    ],
    frames: [
      { q: "……在哪儿？|… zài nǎr?|Where is …?",
        t: [{ s: ["银行|yínháng", "医院|yīyuàn", "图书馆|túshūguǎn"] }, "在|zài", { s: ["超市|chāoshì", "公园|gōngyuán", "学校|xuéxiào"] }, "的|de", { s: ["旁边|pángbiān", "对面|duìmiàn", "前面|qiánmiàn", "后面|hòumiàn"] }, "。|."],
        ex: "银行在超市的旁边。|Yínháng zài chāoshì de pángbiān.|The bank is next to the supermarket." },
      { q: "远不远？|Yuǎn bu yuǎn?|Is it far?",
        t: [{ s: ["我家|wǒ jiā", "图书馆|túshūguǎn", "公园|gōngyuán"] }, "离|lí", { s: ["学校|xuéxiào", "这儿|zhèr"] }, { s: ["很远|hěn yuǎn", "不远|bù yuǎn", "很近|hěn jìn"] }, "。|."],
        ex: "我家离学校很近。|Wǒ jiā lí xuéxiào hěn jìn.|My home is close to school." },
      { q: "怎么走？|Zěnme zǒu?|How do I get there?",
        t: ["先往前走|xiān wǎng qián zǒu", "，|,", "再往|zài wǎng", { s: ["左|zuǒ", "右|yòu"] }, "拐|guǎi", "，|,", { s: ["银行|yínháng", "图书馆|túshūguǎn"] }, "在你的|zài nǐ de", { s: ["左边|zuǒbian", "右边|yòubian"] }, "。|."],
        ex: "先往前走，再往右拐，图书馆在你的左边。|Xiān wǎng qián zǒu, zài wǎng yòu guǎi, túshūguǎn zài nǐ de zuǒbian.|Go straight, then turn right; the library is on your left." },
    ],
    errors: [
      { ok: "我家离学校很近。", bad: ["我家从学校很近。"], tip: "Use 离 for distance: A 离 B 很近." },
      { ok: "银行在超市的旁边。", bad: ["银行在旁边的超市。"], tip: "Thing + 在 + place + 的 + position." },
    ],
    fill: [
      { q: "图书馆___学校不远。", o: ["离", "在", "往", "有"], a: 0, en: "The library isn't far from school." },
      { q: "先往前走，再___左拐。", o: ["往", "离", "在", "去"], a: 0, en: "Go straight, then turn left." },
    ],
    tip: "辶 is about walking: 远, 近, 边, 这, 还. 左 or 右? 右 has a mouth 口, and you eat with your right hand.",
  },
  {
    id: "d3", zone: "c3", week: 13, title: "我觉得……", en: "Giving opinions", when: "Week 13",
    words: [
      "觉得|juéde|to think; to feel (opinion)", "方便|fāngbiàn|convenient", "安静|ānjìng|quiet",
      "热闹|rènao|lively; busy (with people)", "干净|gānjìng|clean", "中间|zhōngjiān|between; in the middle",
      "一直|yìzhí|straight on", "地图|dìtú|map",
    ],
    review: ["因为", "所以", "附近"],
    frames: [
      { q: "你觉得……怎么样？|Nǐ juéde … zěnmeyàng?|What do you think of …?",
        t: ["我觉得|wǒ juéde", { s: ["这个公园|zhège gōngyuán", "图书馆|túshūguǎn", "商场|shāngchǎng"] }, "很|hěn", { s: ["安静|ānjìng", "热闹|rènao", "干净|gānjìng", "方便|fāngbiàn"] }, "。|."],
        ex: "我觉得这个公园很安静。|Wǒ juéde zhège gōngyuán hěn ānjìng.|I think this park is quiet." },
      { q: "我觉得……，因为……|Wǒ juéde …, yīnwèi …|I think …, because …",
        t: ["我觉得|wǒ juéde", { s: ["商场|shāngchǎng", "超市|chāoshì", "图书馆|túshūguǎn"] }, "很|hěn", { s: ["方便|fāngbiàn", "干净|gānjìng", "安静|ānjìng"] }, "，|,", "因为|yīnwèi", { s: ["离我家很近|lí wǒ jiā hěn jìn", "人不多|rén bù duō"] }, "。|."],
        ex: "我觉得商场很方便，因为离我家很近。|Wǒ juéde shāngchǎng hěn fāngbiàn, yīnwèi lí wǒ jiā hěn jìn.|I think the mall is convenient because it's close to my home." },
      { q: "……在哪儿？|… zài nǎr?|Where is …?",
        t: [{ s: ["银行|yínháng", "公园|gōngyuán", "图书馆|túshūguǎn"] }, "在|zài", { s: ["超市和饭馆|chāoshì hé fànguǎn", "学校和医院|xuéxiào hé yīyuàn"] }, "中间|zhōngjiān", "。|."],
        ex: "银行在超市和饭馆中间。|Yínháng zài chāoshì hé fànguǎn zhōngjiān.|The bank is between the supermarket and the restaurant." },
      { q: "怎么走？|Zěnme zǒu?|How do I get there?",
        t: ["一直|yìzhí", "往前走|wǎng qián zǒu", "，|,", "然后往|ránhòu wǎng", { s: ["左|zuǒ", "右|yòu"] }, "拐|guǎi", "。|."],
        ex: "一直往前走，然后往左拐。|Yìzhí wǎng qián zǒu, ránhòu wǎng zuǒ guǎi.|Go straight on, then turn left." },
    ],
    errors: [
      { ok: "我觉得图书馆很安静。", bad: ["我觉得图书馆安静很。"], tip: "很 comes before the adjective: 很安静." },
      { ok: "银行在超市和饭馆中间。", bad: ["银行在中间超市和饭馆。"], tip: "A 在 B 和 C 中间: 中间 goes at the end." },
      { ok: "这个公园很干净。", bad: ["这个公园很干静。"], tip: "干净 = clean (净 has 冫, like clear water). 安静 = quiet." },
    ],
    fill: [
      { q: "你觉得这个商场___？", o: ["怎么样", "什么", "哪儿", "几"], a: 0, en: "What do you think of this mall?" },
      { q: "我觉得商场很方便，___离我家很近。", o: ["因为", "所以", "但是", "然后"], a: 0, en: "I think the mall is convenient because it's close to my home." },
      { q: "图书馆人不多，很___。", o: ["安静", "热闹", "方便", "干净"], a: 0, en: "There aren't many people in the library. It's very quiet." },
    ],
    tip: "青 gives the sound: 静, 净, 请 and 情 all sound like qing / jing. 静 or 净? 净 has 冫 (water), so it means clean. 闹 = 市 (market) inside a 门 (door): noisy and lively.",
  },
  {
    id: "d4", zone: "c3", week: 14, title: "多少钱？", en: "Shopping: how much is it?", when: "Week 14",
    words: [
      "买|mǎi|to buy", "卖|mài|to sell", "东西|dōngxi|thing; stuff", "块|kuài|kuai (spoken unit of money)",
      "钱|qián|money", "一共|yígòng|altogether; in total", "试|shì|to try (on)",
      "件|jiàn|measure word for tops (一件衬衫)", "双|shuāng|a pair (一双鞋子)", "条|tiáo|measure word for long things (一条裤子)",
      "太……了|tài……le|too … (太贵了)", "便宜一点儿|piányi yìdiǎnr|a bit cheaper",
    ],
    review: ["贵", "便宜", "多少", "衣服", "衬衫"],
    frames: [
      { q: "这件衬衫多少钱？|Zhè jiàn chènshān duōshao qián?|How much is this shirt?",
        t: [{ s: ["这件衬衫|zhè jiàn chènshān", "这双鞋子|zhè shuāng xiézi", "这条裙子|zhè tiáo qúnzi"] }, { s: ["一百块|yìbǎi kuài", "二百块|èrbǎi kuài", "一百五十块|yìbǎi wǔshí kuài"] }, "。|."],
        ex: "这件衬衫一百块。|Zhè jiàn chènshān yìbǎi kuài.|This shirt is 100 kuai." },
      { q: "你要买什么？|Nǐ yào mǎi shénme?|What would you like to buy?",
        t: ["我要|wǒ yào", { s: ["一件衬衫|yí jiàn chènshān", "两双鞋子|liǎng shuāng xiézi", "一条裤子|yì tiáo kùzi"] }, "。|."],
        ex: "我要两双鞋子。|Wǒ yào liǎng shuāng xiézi.|I'd like two pairs of shoes." },
      { q: "太贵了？讲价！|Tài guì le? Jiǎngjià!|Too expensive? Bargain!",
        t: ["太贵了|tài guì le", "！|!", "便宜一点儿吧|piányi yìdiǎnr ba", "。|."],
        ex: "太贵了！便宜一点儿吧。|Tài guì le! Piányi yìdiǎnr ba.|Too expensive! A bit cheaper, please." },
      { q: "一共多少钱？|Yígòng duōshao qián?|How much altogether?",
        t: ["我买|wǒ mǎi", { s: ["一件衬衫|yí jiàn chènshān", "一条裙子|yì tiáo qúnzi"] }, "和|hé", "一双鞋子|yì shuāng xiézi", "，|,", "一共|yígòng", { s: ["三百块|sānbǎi kuài", "二百五十块|èrbǎi wǔshí kuài"] }, "。|."],
        ex: "我买一件衬衫和一双鞋子，一共三百块。|Wǒ mǎi yí jiàn chènshān hé yì shuāng xiézi, yígòng sānbǎi kuài.|I'm buying a shirt and a pair of shoes: 300 kuai altogether." },
      { q: "我可以试试吗？|Wǒ kěyǐ shìshi ma?|Can I try it on?",
        t: ["我|wǒ", "可以|kěyǐ", "试试|shìshi", { s: ["这件|zhè jiàn", "那双|nà shuāng", "这条|zhè tiáo"] }, "吗|ma", "？|?"],
        ex: "我可以试试这件吗？|Wǒ kěyǐ shìshi zhè jiàn ma?|Can I try this one on?" },
    ],
    fill: [
      { q: "一___衬衫", o: ["件", "双", "条", "个"], a: 0, en: "a shirt" },
      { q: "一___鞋子", o: ["双", "件", "条", "本"], a: 0, en: "a pair of shoes" },
      { q: "一___裤子", o: ["条", "件", "双", "个"], a: 0, en: "a pair of trousers" },
      { q: "我想___一件衬衫。（buy）", o: ["买", "卖", "试", "穿"], a: 0, en: "I want to buy a shirt." },
      { q: "这个商店___衣服。（sell）", o: ["卖", "买", "试", "看"], a: 0, en: "This shop sells clothes." },
      { q: "一件一百块，一双二百块，___三百块。", o: ["一共", "太", "便宜", "多少"], a: 0, en: "100 + 200 = 300 altogether." },
    ],
    errors: [
      { ok: "这件衬衫太贵了！|Zhè jiàn chènshān tài guì le!", bad: ["这件衬衫太贵！|Zhè jiàn chènshān tài guì!", "这件衬衫很贵了！|Zhè jiàn chènshān hěn guì le!"], tip: "太 + adjective + 了 go together: 太贵了." },
      { ok: "我要两双鞋子。|Wǒ yào liǎng shuāng xiézi.", bad: ["我要两个鞋子。|Wǒ yào liǎng gè xiézi.", "我要二双鞋子。|Wǒ yào èr shuāng xiézi."], tip: "Shoes come in pairs: 双. Use 两 before a measure word." },
      { ok: "一共多少钱？|Yígòng duōshao qián?", bad: ["多少钱一共？|Duōshao qián yígòng?"], tip: "一共 comes first: 一共 + 多少钱." },
    ],
    tip: "The customer's 4 steps: 看一看 → 问一问 → 谈一谈 → 买不买. 贝 inside 买 · 卖 · 贵 means money.",
  },
  {
    id: "d5", zone: "c3", week: 15, title: "比一比", en: "Compare & choose", when: "Week 15",
    words: [
      "还是|háishi|or (in a question)", "更|gèng|even more", "最|zuì|the most", "一样|yíyàng|the same",
      "新|xīn|new", "旧|jiù|old; used (not new)",
    ],
    review: ["比", "贵", "便宜", "好看"],
    frames: [
      { q: "你要红的还是蓝的？|Nǐ yào hóng de háishi lán de?|Do you want the red one or the blue one?",
        t: ["你要|nǐ yào", { s: ["红的|hóng de", "新的|xīn de", "大的|dà de"] }, "还是|háishi", { s: ["蓝的|lán de", "旧的|jiù de", "小的|xiǎo de"], link: 0 }, "？|?"],
        ex: "你要新的还是旧的？|Nǐ yào xīn de háishi jiù de?|Do you want a new one or a used one?" },
      { q: "这件比那件便宜吗？|Zhè jiàn bǐ nà jiàn piányi ma?|Is this one cheaper than that one?",
        t: [{ s: ["这件|zhè jiàn", "这双|zhè shuāng", "这条|zhè tiáo"] }, "比|bǐ", { s: ["那件|nà jiàn", "那双|nà shuāng", "那条|nà tiáo"], link: 0 }, { s: ["便宜|piányi", "贵|guì", "好看|hǎokàn"] }, "。|."],
        ex: "这件比那件便宜。|Zhè jiàn bǐ nà jiàn piányi.|This one is cheaper than that one." },
      { q: "那件呢？|Nà jiàn ne?|And that one?",
        t: ["这件很|zhè jiàn hěn", { s: ["便宜|piányi", "好看|hǎokàn"] }, "，|,", "那件更|nà jiàn gèng", { s: ["便宜|piányi", "好看|hǎokàn"], link: 0 }, "。|."],
        ex: "这件很便宜，那件更便宜。|Zhè jiàn hěn piányi, nà jiàn gèng piányi.|This one is cheap; that one is even cheaper." },
      { q: "哪件最便宜？|Nǎ jiàn zuì piányi?|Which one is the cheapest?",
        t: ["三件衬衫|sān jiàn chènshān", "，|,", { s: ["蓝的|lán de", "红的|hóng de", "白的|bái de"] }, "最|zuì", { s: ["便宜|piányi", "贵|guì", "好看|hǎokàn"] }, "。|."],
        ex: "三件衬衫，蓝的最便宜。|Sān jiàn chènshān, lán de zuì piányi.|Of the three shirts, the blue one is the cheapest." },
      { q: "这两件一样吗？|Zhè liǎng jiàn yíyàng ma?|Are these two the same?",
        t: ["这两件衬衫|zhè liǎng jiàn chènshān", { s: ["一样|yíyàng", "不一样|bù yíyàng"] }, { s: ["贵|guì", "大|dà", "好看|hǎokàn"] }, "。|."],
        ex: "这两件衬衫一样贵。|Zhè liǎng jiàn chènshān yíyàng guì.|These two shirts cost the same." },
    ],
    fill: [
      { q: "你要新的___旧的？", o: ["还是", "和", "也", "都"], a: 0, en: "Do you want a new one or a used one?" },
      { q: "这件八十块，那件五十块。那件___这件便宜。", o: ["比", "更", "最", "一样"], a: 0, en: "That one is cheaper than this one." },
      { q: "这件很便宜，那件___便宜。", o: ["更", "最", "比", "还是"], a: 0, en: "This one is cheap; that one is even cheaper." },
      { q: "A 二百块，B 一百二十块，C 五十块。C ___便宜。", o: ["最", "更", "比", "一样"], a: 0, en: "C is the cheapest." },
      { q: "这件九十块，那件也九十块。两件___贵。", o: ["一样", "最", "更", "比"], a: 0, en: "The two cost the same." },
      { q: "这件衬衫不是新的，是___的。", o: ["旧", "新", "大", "贵"], a: 0, en: "This shirt isn't new; it's used." },
    ],
    errors: [
      { ok: "这件比那件便宜。|Zhè jiàn bǐ nà jiàn piányi.", bad: ["这件比那件很便宜。|Zhè jiàn bǐ nà jiàn hěn piányi.", "这件便宜比那件。|Zhè jiàn piányi bǐ nà jiàn."], tip: "比 + the other thing + adjective. No 很 after 比." },
      { ok: "那件更便宜。|Nà jiàn gèng piányi.", bad: ["那件很更便宜。|Nà jiàn hěn gèng piányi.", "那件便宜更。|Nà jiàn piányi gèng."], tip: "更 and 最 sit right before the adjective, with no 很." },
      { ok: "你要红的还是蓝的？|Nǐ yào hóng de háishi lán de?", bad: ["你要红的还是蓝的吗？|Nǐ yào hóng de háishi lán de ma?"], tip: "还是 already makes a question: no 吗." },
      { ok: "这两件衬衫一样贵。|Zhè liǎng jiàn chènshān yíyàng guì.", bad: ["这两件衬衫贵一样。|Zhè liǎng jiàn chènshān guì yíyàng."], tip: "一样 comes before the adjective: 一样贵, 一样大." },
    ],
    tip: "Shop like a pro: 比 compares two things, 更 = even more, 最 = the most of all, 一样 = no difference. Always ask: 新的还是旧的？",
  },
  {
    // Week 16 counts for the final exam (Jane, 2026-11-25). Chunks 大杯 / 中杯 · 少糖 · 带走 are taught, not counted as words.
    id: "d6", zone: "c3", week: 16, title: "在奶茶店", en: "At the bubble-tea shop", when: "Week 16",
    words: [
      "奶茶|nǎichá|milk tea", "杯|bēi|cup (measure word: 一杯奶茶)", "冰|bīng|iced; ice",
      "热|rè|hot", "甜|tián|sweet", "糖|táng|sugar",
    ],
    review: ["还是", "比", "一共", "块", "因为", "太……了", "喝", "果汁"],
    frames: [
      { q: "你要什么？|Nǐ yào shénme?|What would you like?",
        t: ["我要一杯|wǒ yào yì bēi", { s: ["冰|bīng", "热|rè"] }, "奶茶|nǎichá", "，|,", { s: ["大杯|dà bēi", "中杯|zhōng bēi"] }, "，|,", { s: ["少糖|shǎo táng", "不要糖|bú yào táng"] }, "。|."],
        ex: "我要一杯冰奶茶，大杯，少糖。|Wǒ yào yì bēi bīng nǎichá, dà bēi, shǎo táng.|I'd like an iced milk tea, large, less sugar." },
      { q: "你要冰的还是热的？|Nǐ yào bīng de háishi rè de?|Iced or hot?",
        t: ["我要|wǒ yào", { s: ["冰的|bīng de", "热的|rè de"] }, "，|,", "带走|dàizǒu", "。|."],
        ex: "我要热的，带走。|Wǒ yào rè de, dàizǒu.|A hot one, to go." },
      { q: "一共多少钱？|Yígòng duōshao qián?|How much altogether?",
        t: ["一共|yígòng", { s: ["三十五块|sānshíwǔ kuài", "二十五块|èrshíwǔ kuài", "四十块|sìshí kuài"] }, "。|."],
        ex: "一共三十五块。|Yígòng sānshíwǔ kuài.|35 kuai altogether." },
      { q: "你要哪个？|Nǐ yào nǎge?|Which one would you like?",
        t: ["我要这个|wǒ yào zhège", "，|,", "因为|yīnwèi", "它比那个|tā bǐ nàge", { s: ["便宜|piányi", "甜|tián", "大|dà"] }, "。|."],
        ex: "我要这个，因为它比那个便宜。|Wǒ yào zhège, yīnwèi tā bǐ nàge piányi.|I'll take this one, because it's cheaper than that one." },
    ],
    fill: [
      { q: "我要一___冰奶茶。", o: ["杯", "件", "双", "条"], a: 0, en: "I'd like an iced milk tea." },
      { q: "你要冰的___热的？", o: ["还是", "和", "也", "比"], a: 0, en: "Iced or hot?" },
      { q: "今天很热，我要___的。", o: ["冰", "热", "甜", "糖"], a: 0, en: "It's hot today: I want an iced one." },
      { q: "我不喜欢太甜的，我要少___。", o: ["糖", "冰", "杯", "块"], a: 0, en: "I don't like it too sweet: less sugar." },
      { q: "中杯二十五块，大杯三十块。中杯___大杯便宜。", o: ["比", "更", "最", "一样"], a: 0, en: "The medium is cheaper than the large." },
      { q: "奶茶二十五块，果汁二十块，___四十五块。", o: ["一共", "太", "最", "多少"], a: 0, en: "Milk tea 25, juice 20: 45 kuai altogether." },
    ],
    errors: [
      { ok: "我要一杯冰奶茶。|Wǒ yào yì bēi bīng nǎichá.", bad: ["我要一个冰奶茶。|Wǒ yào yí gè bīng nǎichá.", "我要一件冰奶茶。|Wǒ yào yí jiàn bīng nǎichá."], tip: "Drinks come in cups: 一杯." },
      { ok: "我要一杯冰奶茶，大杯，少糖。|Wǒ yào yì bēi bīng nǎichá, dà bēi, shǎo táng.", bad: ["我要一杯奶茶冰，大杯，少糖。|Wǒ yào yì bēi nǎichá bīng, dà bēi, shǎo táng."], tip: "冰 / 热 goes before the drink: 冰奶茶, 热奶茶." },
      { ok: "你要冰的还是热的？|Nǐ yào bīng de háishi rè de?", bad: ["你要冰的还是热的吗？|Nǐ yào bīng de háishi rè de ma?"], tip: "还是 already makes a question: no 吗." },
      { ok: "我要这个，因为它比那个便宜。|Wǒ yào zhège, yīnwèi tā bǐ nàge piányi.", bad: ["我要这个，因为它比那个很便宜。|Wǒ yào zhège, yīnwèi tā bǐ nàge hěn piányi."], tip: "No 很 after 比." },
    ],
    tip: "The order line: 我要一杯 → 冰 / 热 + drink → 大杯 / 中杯 → 少糖 → 带走. 冰 has 冫 (ice); 汁 and 水 have 氵 (water).",
  },
  // ───────── Semester 2 ─────────
  {
    id: "r1", zone: "r", term: 2, week: 101, opens: "2027-01-04", title: "寒假你做了什么？", en: "What did you do in the winter holiday?", when: "Week 1 · 4 Jan",
    can: "Say what you did, and didn't do, in the winter holiday.",
    grammar: ["了 (done)", "没 + verb (not done)", "吧 (let's …)"],
    plan: { core: 9, gold: 14 },
    words: [
      "寒假|hánjià|winter holiday",
      "看见|kànjiàn|to see",
      "听见|tīngjiàn|to hear",
      "找|zhǎo|to look for",
      "到|dào|to arrive; to get to",
      "晚|wǎn|late",
      "早|zǎo|early",
      "睡|shuì|to sleep",
      "说话|shuōhuà|to talk; to speak",
    ],
    gold: [
      "见|jiàn|to see; to meet",
      "儿子|érzi|son",
      "女儿|nǚ’ér|daughter",
      "孩子|háizi|child",
      "小朋友|xiǎopéngyǒu|child",
      "男|nán|male",
      "女|nǚ|female",
      "男朋友|nánpéngyou|boyfriend",
      "女朋友|nǚpéngyou|girlfriend",
      "男孩儿|nánháir|boy",
      "女孩儿|nǚháir|girl",
      "小孩儿|xiǎoháir|child",
      "丈夫|zhàngfu|husband",
      "妻子|qīzi|wife",
    ],
    frames: [
      { q: "寒假你做了什么？|Hánjià nǐ zuòle shénme?|What did you do in the winter holiday?",
        t: [{ s: ["我|wǒ", "我哥哥|wǒ gēge", "我的朋友|wǒ de péngyou"] }, "寒假|hánjià", { s: ["去了|qùle", "看了|kànle", "买了|mǎile"] }, { s: ["中国|Zhōngguó", "一个电影|yí gè diànyǐng", "一件衣服|yí jiàn yīfu"], link: 1 }, "。|."],
        ex: "我寒假去了中国。|Wǒ hánjià qùle Zhōngguó.|I went to China in the winter holiday." },
      { q: "你做作业了吗？|Nǐ zuò zuòyè le ma?|Did you do your homework?",
        t: ["没有，|méiyǒu,", "我|wǒ", "没|méi", { s: ["做作业|zuò zuòyè", "看书|kàn shū", "去学校|qù xuéxiào"] }, "。|."],
        ex: "没有，我没做作业。|Méiyǒu, wǒ méi zuò zuòyè.|No, I didn't do my homework." },
      { q: "你昨天几点到家？|Nǐ zuótiān jǐ diǎn dào jiā?|What time did you get home yesterday?",
        t: ["我昨天|wǒ zuótiān", { s: ["晚上九点|wǎnshang jiǔ diǎn", "下午五点|xiàwǔ wǔ diǎn", "很晚|hěn wǎn"] }, "到家|dào jiā", "。|."],
        ex: "我昨天晚上九点到家。|Wǒ zuótiān wǎnshang jiǔ diǎn dào jiā.|I got home at nine last night." },
      { q: "我们做什么？|Wǒmen zuò shénme?|What shall we do?",
        t: ["我们|wǒmen", { s: ["去看电影|qù kàn diànyǐng", "去吃饭|qù chīfàn", "去找老师|qù zhǎo lǎoshī"] }, "吧|ba", "！|!"],
        ex: "我们去看电影吧！|Wǒmen qù kàn diànyǐng ba!|Let's go and see a film!" },
    ],
    fill: [
      { q: "寒假我去___中国。", o: ["了", "没", "吧", "吗"], a: 0, en: "I went to China in the winter holiday." },
      { q: "寒假我___去越南，我在家。", o: ["没", "不", "了", "吧"], a: 0, en: "I didn't go to Vietnam in the holiday. I was at home." },
      { q: "你做作业了吗？— 没有，我没___作业。", o: ["做", "做了", "了", "不做"], a: 0, en: "Did you do your homework? No, I didn't." },
      { q: "今天天气很好，我们去公园___！", o: ["吧", "吗", "了", "呢"], a: 0, en: "The weather is great today. Let's go to the park!" },
      { q: "你___我的书包了吗？", o: ["看见", "听见", "说话", "睡"], a: 0, en: "Have you seen my schoolbag?" },
      { q: "老师说什么？我没___。", o: ["听见", "看见", "找", "到"], a: 0, en: "What did the teacher say? I didn't hear." },
    ],
    errors: [
      { ok: "我昨天没去学校。|Wǒ zuótiān méi qù xuéxiào.", bad: ["我昨天没去了学校。|Wǒ zuótiān méi qùle xuéxiào.", "我昨天不去学校。|Wǒ zuótiān bú qù xuéxiào."], tip: "Didn't happen: 没 + verb, with no 了." },
      { ok: "我寒假去了中国。|Wǒ hánjià qùle Zhōngguó.", bad: ["我寒假了去中国。|Wǒ hánjià le qù Zhōngguó."], tip: "了 goes right after the verb: 去了, 看了, 买了." },
      { ok: "我们去吃饭吧！|Wǒmen qù chīfàn ba!", bad: ["我们去吃饭吗！|Wǒmen qù chīfàn ma!", "我们吧去吃饭。|Wǒmen ba qù chīfàn."], tip: "吧 at the end turns it into an idea: let's …" },
    ],
    tip: "Done or not done? Done: verb + 了 (我去了). Not done: 没 + verb, with no 了 (我没去). An idea for us: … 吧！",
  },
  {
    id: "r2", zone: "r", term: 2, week: 102, opens: "2027-01-11", title: "你在做什么？", en: "What are you doing?", when: "Week 2 · 11 Jan",
    can: "Say where you are and what you are doing right now, on the phone.",
    grammar: ["在 / 正在 + verb (+ 呢)", "房间里有…", "有的…有的…"],
    plan: { core: 10, gold: 11 },
    words: [
      "正在|zhèngzài|right now (doing)",
      "房间|fángjiān|room",
      "里|lǐ|inside (房间里)",
      "外边|wàibian|outside",
      "这些|zhèxiē|these",
      "那些|nàxiē|those",
      "有的|yǒude|some (有的…有的…)",
      "有些|yǒuxiē|some",
      "一下|yíxià|a bit, quickly (看一下)",
      "电脑|diànnǎo|computer",
    ],
    gold: [
      "它|tā|it",
      "它们|tāmen|they (things, animals)",
      "她们|tāmen|they (girls, women)",
      "哪个|nǎge|which one",
      "哪些|nǎxiē|which ones",
      "这边|zhèbiān|here",
      "那边|nàbiān|there",
      "一些|yìxiē|some; a few",
      "一半|yíbàn|half",
      "些|xiē|some (这些 = these)",
      "只|zhī|(measure word for animals)",
    ],
    frames: [
      { q: "你在做什么？|Nǐ zài zuò shénme?|What are you doing?",
        t: [{ s: ["我|wǒ", "我妈妈|wǒ māma", "我弟弟|wǒ dìdi"] }, { s: ["在|zài", "正在|zhèngzài"] }, { s: ["看书|kàn shū", "玩电脑|wán diànnǎo", "打电话|dǎ diànhuà", "睡觉|shuìjiào"] }, "呢|ne", "。|."],
        ex: "我在看书呢。|Wǒ zài kàn shū ne.|I'm reading." },
      { q: "你的房间里有什么？|Nǐ de fángjiān li yǒu shénme?|What is in your room?",
        t: ["我的房间里有|wǒ de fángjiān li yǒu", { s: ["一个电脑|yí gè diànnǎo", "很多书|hěn duō shū", "两个书包|liǎng gè shūbāo"] }, "。|."],
        ex: "我的房间里有一个电脑。|Wǒ de fángjiān li yǒu yí gè diànnǎo.|There is a computer in my room." },
      { q: "外边怎么样？|Wàibian zěnmeyàng?|What's it like outside?",
        t: ["外边|wàibian", { s: ["有很多人|yǒu hěn duō rén", "很热|hěn rè", "很安静|hěn ānjìng"] }, "。|."],
        ex: "外边有很多人。|Wàibian yǒu hěn duō rén.|There are a lot of people outside." },
      { q: "同学们在做什么？|Tóngxuémen zài zuò shénme?|What are the students doing?",
        t: ["同学们|tóngxuémen", "有的|yǒude", { s: ["在看书|zài kàn shū", "在吃饭|zài chīfàn", "在打篮球|zài dǎ lánqiú"] }, "，|,", "有的|yǒude", { s: ["在说话|zài shuōhuà", "在玩电脑|zài wán diànnǎo", "在睡觉|zài shuìjiào"] }, "。|."],
        ex: "同学们有的在看书，有的在说话。|Tóngxuémen yǒude zài kàn shū, yǒude zài shuōhuà.|Some students are reading, some are talking." },
    ],
    fill: [
      { q: "你在做什么？— 我___看书呢。", o: ["在", "了", "没", "吧"], a: 0, en: "What are you doing? I'm reading." },
      { q: "妈妈正在打电话___。", o: ["呢", "吗", "了", "吧"], a: 0, en: "Mum is on the phone." },
      { q: "我的房间___有一个电脑。", o: ["里", "外边", "这些", "有的"], a: 0, en: "There is a computer in my room." },
      { q: "___书是我的，那些书是我哥哥的。", o: ["这些", "有的", "一下", "里"], a: 0, en: "These books are mine; those are my brother's." },
      { q: "同学们___在看书，有的在说话。", o: ["有的", "这些", "那些", "一下"], a: 0, en: "Some students are reading, some are talking." },
      { q: "这个字我不懂，我问___老师。", o: ["一下", "有的", "里", "正在"], a: 0, en: "I don't understand this character. I'll quickly ask the teacher." },
    ],
    errors: [
      { ok: "我在看书呢。|Wǒ zài kàn shū ne.", bad: ["我在看书了。|Wǒ zài kàn shū le.", "我看书在呢。|Wǒ kàn shū zài ne."], tip: "Happening now: 在 / 正在 + verb (+ 呢), with no 了." },
      { ok: "我的房间里有一个电脑。|Wǒ de fángjiān li yǒu yí gè diànnǎo.", bad: ["我的房间有里一个电脑。|Wǒ de fángjiān yǒu li yí gè diànnǎo.", "一个电脑有我的房间里。|Yí gè diànnǎo yǒu wǒ de fángjiān li."], tip: "Place first, then 有: 房间里有…" },
      { ok: "有的同学在看书，有的同学在说话。|Yǒude tóngxué zài kàn shū, yǒude tóngxué zài shuōhuà.", bad: ["有的同学在看书，有的在同学说话。|Yǒude tóngxué zài kàn shū, yǒude zài tóngxué shuōhuà."], tip: "有的 + person, 有的 + person: two groups doing different things." },
    ],
    tip: "Now, done or not done? 我在看书 (now) · 我看了书 (done) · 我没看书 (not done).",
  },
  {
    id: "c4a", zone: "c4", term: 2, week: 103, opens: "2027-01-18", title: "快要过年了", en: "New Year is coming", when: "Week 3 · 18 Jan",
    can: "Say what your family is getting ready for Tết.",
    grammar: ["快要…了 (about to)"],
    plan: { core: 8, gold: 6 },
    // Planned (Notion: Mandarin II 下学期学习地图). Add words, gold, frames, fill, errors in the week it opens.
    // core: 春节 过年 快要 准备 开始 明年 去年 大家
    // gold: 面包 面条儿 杯子 做饭 包 花
    words: [],
  },
  {
    id: "c4b", zone: "c4", term: 2, week: 104, opens: "2027-01-25", title: "买年货、送礼物", en: "New Year shopping & gifts", when: "Week 4 · 25 Jan",
    can: "Buy New Year food and say who you give what to.",
    grammar: ["给 / 送 + person + thing", "了 + number (买了两个)"],
    plan: { core: 9, gold: 6 },
    // Planned (Notion: Mandarin II 下学期学习地图). Add words, gold, frames, fill, errors in the week it opens.
    // core: 给 送 菜 鱼 肉 水果 饺子 包子 鸡蛋
    // gold: 红茶 绿茶 咖啡 不错 记得 小时候
    words: [],
  },
  {
    id: "c4c", zone: "c4", term: 2, week: 104, opens: "2027-01-25", title: "拜年", en: "New Year greetings", when: "Week 4 · 25 Jan",
    can: "Greet older people politely for the New Year.",
    grammar: ["您 · 先生 · 女士", "祝你…", "吧"],
    plan: { core: 6, gold: 5 },
    // Planned (Notion: Mandarin II 下学期学习地图). Add words, gold, frames, fill, errors in the week it opens.
    // core: 您 先生 女士 红包 真 吧
    // gold: 从小 一会儿 等 拿 洗
    words: [],
  },
  {
    id: "c4d", zone: "c4", term: 2, week: 105, opens: "2027-02-15", title: "我过过春节", en: "My Tết story", when: "Week 5 · 15 Feb",
    can: "Tell the story of your Tết holiday.",
    grammar: ["过 (have done before)", "次 (times)", "做完 · 准备好 · 写错 · 听懂"],
    plan: { core: 6, gold: 0 },
    // Planned (Notion: Mandarin II 下学期学习地图). Add words, gold, frames, fill, errors in the week it opens.
    // core: 过 次 完 好 错 懂
    // gold: 
    words: [],
  },
  {
    id: "k1", zone: "k", term: 2, week: 106, opens: "2027-02-22", title: "我生病了", en: "At the clinic", when: "Week 6 · 22 Feb",
    can: "Tell a doctor what hurts and understand how to take medicine.",
    grammar: ["别 + verb (don't)", "一天…次", "有点儿 + adjective"],
    plan: { core: 12, gold: 8 },
    // Planned (Notion: Mandarin II 下学期学习地图). Add words, gold, frames, fill, errors in the week it opens.
    // core: 病 生病 看病 疼 身体 舒服 累 药 药店 休息 别 有点儿
    // gold: 不要 没事 床 坏 跑 有时 经常 每
    words: [],
  },
  {
    id: "c5a", zone: "c5", term: 2, week: 108, opens: "2027-03-15", title: "天气怎么样？", en: "What's the weather like?", when: "Week 8 · 15 Mar",
    can: "Read a weather report and decide when to go.",
    grammar: ["可能 (maybe)", "怎么样？"],
    plan: { core: 9, gold: 8 },
    // Planned (Notion: Mandarin II 下学期学习地图). Add words, gold, frames, fill, errors in the week it opens.
    // core: 天气 下雨 雨 雪 晴 阴 冷 怎么样 可能
    // gold: 门票 门口 飞 游 路上 出门 过来 过去
    words: [],
  },
  {
    id: "c5b", zone: "c5", term: 2, week: 109, opens: "2027-03-22", title: "怎么去？", en: "How do we get there?", when: "Week 9 · 22 Mar",
    can: "Book a ticket and say how you went.",
    grammar: ["是…的 (我是坐飞机去的)"],
    plan: { core: 8, gold: 8 },
    // Planned (Notion: Mandarin II 下学期学习地图). Add words, gold, frames, fill, errors in the week it opens.
    // core: 机场 机票 票 车站 打车 公交车 出国 酒店
    // gold: 进去 上来 下去 外面 里面 上面 下面 前
    words: [],
  },
  {
    id: "c5c", zone: "c5", term: 2, week: 110, opens: "2027-03-29", title: "我去过", en: "Places I have been", when: "Week 10 · 29 Mar",
    can: "Say where you have been and for how long.",
    grammar: ["已经 / 还没有", "第一次", "玩了三天 (how long)"],
    plan: { core: 7, gold: 8 },
    // Planned (Notion: Mandarin II 下学期学习地图). Add words, gold, frames, fill, errors in the week it opens.
    // core: 已经 旅游 第 小时 分钟 白天 时
    // gold: 后 上 下 外 边 洗手间 站 从
    words: [],
  },
  {
    id: "c5d", zone: "c5", term: 2, week: 111, opens: "2027-04-05", title: "回来了", en: "Coming and going", when: "Week 11 · 5 Apr",
    can: "Say who went where, and who came back.",
    grammar: ["回来 · 出去 · 进来 · 上去 …"],
    plan: { core: 8, gold: 8 },
    // Planned (Notion: Mandarin II 下学期学习地图). Add words, gold, frames, fill, errors in the week it opens.
    // core: 回来 回去 出去 进来 出来 起来 上去 下来
    // gold: 跟 间 忘 手表 开车 元 少 周
    words: [],
  },
  {
    id: "c6a", zone: "c6", term: 2, week: 112, opens: "2027-04-12", title: "采访同学", en: "Interview a classmate", when: "Week 12 · 12 Apr",
    can: "Ask why, and say how well someone does something.",
    grammar: ["为什么？", "verb + 得 + 很好"],
    plan: { core: 6, gold: 15 },
    // Planned (Notion: Mandarin II 下学期学习地图). Add words, gold, frames, fill, errors in the week it opens.
    // core: 为什么 告诉 介绍 事情 事 自己
    // gold: 爱好 帮 帮忙 笑 画 鸟 狗 猫 好听 好玩儿 教 词 名 位 姓名
    words: [],
  },
  {
    id: "c6b", zone: "c6", term: 2, week: 113, opens: "2027-04-19", title: "写新闻", en: "Write the news", when: "Week 13 · 19 Apr",
    can: "Write a 3–5 sentence news story.",
    grammar: ["一…就…", "着"],
    plan: { core: 6, gold: 15 },
    // Planned (Notion: Mandarin II 下学期学习地图). Add words, gold, frames, fill, errors in the week it opens.
    // core: 就 开学 考 题 班 着
    // gold: 打开 网上 读 读书 书店 电影院 饭店 店 公司 大学 中学 小学 高中 星期日 本
    words: [],
  },
  {
    id: "c6c", zone: "c6", term: 2, week: 114, opens: "2027-05-17", title: "新闻播报", en: "News broadcast", when: "Week 14 · 17 May",
    can: "Read your news on air and answer questions.",
    grammar: ["Review"],
    plan: { core: 7, gold: 14 },
    // Planned (Notion: Mandarin II 下学期学习地图). Add words, gold, frames, fill, errors in the week it opens.
    // core: 运动 跳舞 唱 歌 有意思 没意思 上网
    // gold: 动 正 啊 得 地 但 让 那么 那样 这么 这样 面 不好意思 出
    words: [],
  },
];
