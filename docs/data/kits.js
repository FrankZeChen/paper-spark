/* PaperSpark 纸间火花 — Structured Catalog, Books & Interest Mapping
 * Uses window globals instead of fetch() so the site works seamlessly
 * both on GitHub Pages (HTTPS) and when opened directly via file://.
 */

window.PAPERSPARK_REPO = "https://github.com/FrankZeChen/paper-spark";
window.PAPERSPARK_SITE = "https://frankzechen.github.io/paper-spark/";

window.PAPERSPARK_KEYWORD_MAP = [
  {
    triggers: ["小猪佩奇", "佩奇", "乔治", "peppa"],
    originalTag: "恐龙与探险",
    label: "恐龙与动物日常",
    hint: "把孩子喜欢的动物小镇与恐龙兴趣，转化为 100% 原创的观察探索游戏"
  },
  {
    triggers: ["汪汪队", "阿奇", "毛毛", "天天", "paw"],
    originalTag: "救援与小车",
    label: "救援与小小工程",
    hint: "不搬运任何动画角色，只保留孩子最着迷的“出发任务 + 解决问题”"
  },
  {
    triggers: ["冰雪奇缘", "艾莎", "爱莎", "elsa", "雪宝", "frozen"],
    originalTag: "光影与魔法",
    label: "光影与冬日魔法",
    hint: "用光影、对称与小实验满足孩子对“魔法感”的好奇心"
  },
  {
    triggers: ["爱心萌可", "萌可", "公主", "少女"],
    originalTag: "过家家开小店",
    label: "色彩收集与过家家",
    hint: "用原创魔法小店与色彩图鉴，承接孩子对收集和角色扮演的热爱"
  }
];

window.PAPERSPARK_INTEREST_CHIPS = [
  { tag: "恐龙与探险", icon: "dino" },
  { tag: "光影与魔法", icon: "spark" },
  { tag: "过家家开小店", icon: "shop" },
  { tag: "救援与小车", icon: "truck" },
  { tag: "数数与分类", icon: "star" },
  { tag: "涂色与手工", icon: "palette" },
  { tag: "户外与自然", icon: "leaf" }
];

window.PAPERSPARK_KITS = [
  {
    id: "01-rescue-bridge",
    code: "Kit #01",
    title: "小小救援队：地图与造桥任务",
    subtitle: "用方向指令卡规划救援路线，再把一张 A4 纸折成波浪桥比比谁更能撑！",
    ages: ["4", "5", "6"],
    ageLabel: "4–6 岁（4 岁可拆分玩）",
    pages: 6,
    duration: "25–40 分钟",
    prepMinutes: 8,
    effort: "fold-craft",
    effortLabel: "简单折剪",
    effortEmoji: "🟠",
    domains: ["science", "math", "pretend", "art"],
    domainLabels: ["科学探索", "数理逻辑", "假装游戏", "艺术美育"],
    moodTags: ["动脑挑战", "周末深度"],
    pedagogy: ["蒙台梭利错误控制", "皮亚杰动手建构"],
    pedagogyNote: "把编程思维（拆解步骤与试错调试）与结构力学（波浪褶皱增强承重）变成可触摸的游戏，建议 4 岁孩子分成两次轻松玩。",
    interestTags: ["救援与小车", "数数与分类", "涂色与手工"],
    keywords: [
      "救援", "小车", "汽车", "地图", "迷宫", "桥", "造桥", "力学", "科学",
      "实验", "编程", "箭头", "方向", "小狗", "柴犬", "小猫", "小鸭", "小熊",
      "汪汪队", "徽章", "折纸", "硬币", "积木", "挑战", "进阶"
    ],
    homeItems: ["A4 纸 6 张（建议单面）", "2 本一样厚的书（当桥墩）", "10–15 枚硬币或小积木", "剪刀、胶棒、彩笔"],
    parentQuestions: [
      "前面有大泥坑过不去了，你觉得小车应该往哪边转弯？",
      "两张桥纸一模一样重，为什么折成波浪以后突然变这么强壮？",
      "如果让你给小动物建一座全世界最棒的大桥，你会加上什么？"
    ],
    highlights: ["原创动物救援队：豆豆、团团、嘎嘎、抱抱", "严格正确的力学方向：横向平行折出波浪桥", "附 1 页家长极简指南与 5 句启发提问卡"],
    liveUrl: "./kits/01-rescue-bridge/index.html",
    pdfs: {
      bw: "./downloads/01-rescue-bridge/PaperSpark-Kit01-小小救援队-黑白涂色版-A4.pdf",
      color: "./downloads/01-rescue-bridge/PaperSpark-Kit01-小小救援队-彩色打印版-A4.pdf"
    },
    previewPages: [
      { page: "第 1 页", name: "家长极简指南", desc: "准备清单、三关玩法、5 句启发提问与分龄调节" },
      { page: "第 2–3 页", name: "救援大地图 & 指令卡", desc: "4×5 大格地图 + 8 格指令槽 + 20 张方向/搭桥卡 + 4 张图形任务卡" },
      { page: "第 4 页", name: "荣誉徽章 & 立体纸偶", desc: "2 枚可涂色荣誉徽章 + 4 个三角帐篷式立体小棋子" },
      { page: "第 5–6 页", name: "造桥实验模板 & 画板", desc: "1 号平纸桥 vs 2 号波浪桥 + 涂星星记录单 + 梦幻大桥自由画板" }
    ],
    accent: "sun",
    iconType: "rescue"
  },
  {
    id: "02-flashlight-cave",
    code: "Kit #02",
    title: "手电筒魔法洞穴",
    subtitle: "两张纸对齐一叠，关灯用手机手电筒从背面照出隐藏恐龙与小动物！",
    ages: ["4", "5", "6"],
    ageLabel: "4–6 岁",
    pages: 2,
    duration: "10–15 分钟",
    prepMinutes: 1,
    effort: "zero-cut",
    effortLabel: "零剪刀",
    effortEmoji: "🟢",
    domains: ["science", "art"],
    domainLabels: ["科学探索", "艺术美育"],
    moodTags: ["安静专注", "睡前惊喜"],
    pedagogy: ["瑞吉欧光影", "皮亚杰具象探索"],
    pedagogyNote: "呼应瑞吉欧《儿童的一百种语言》中的光影游戏：孩子无需先理解“光的透射”名词，关灯一照就会自己惊呼发现！",
    interestTags: ["恐龙与探险", "光影与魔法", "涂色与手工"],
    keywords: [
      "恐龙", "长颈龙", "剑龙", "手电筒", "洞穴", "夜晚", "光影", "透光",
      "魔法", "小刺猬", "宝箱", "小猫", "涂色", "零剪刀", "简单", "睡觉",
      "佩奇", "乔治", "小猪佩奇", "冰雪", "艾莎", "爱莎", "冰雪奇缘", "星星", "精灵"
    ],
    homeItems: ["普通 70g/80g A4 纸 2 张", "手机手电筒（关灯更好玩）", "回形针 1 个（防滑可选）", "彩笔（照完抽出第 2 页涂色）"],
    parentQuestions: [
      "先别全照出来！你看到了长长的脖子还是尖尖的背，猜猜它是谁？",
      "把手机手电筒离远一点、贴近一点，洞穴里的图案有什么变化？",
      "为什么白纸能让光过去，黑黑的线条却挡住了光呢？"
    ],
    highlights: ["完全零剪刀、零胶水，今晚 1 分钟开玩", "四角星星对齐，6 个洞穴精准藏住 6 个小伙伴", "照完把第 2 页抽出来，直接变成涂色画纸"],
    liveUrl: "./kits/02-flashlight-cave/index.html",
    pdfs: {
      bw: "./downloads/02-flashlight-cave/PaperSpark-Kit02-手电筒魔法洞穴-黑白涂色版-A4.pdf",
      color: "./downloads/02-flashlight-cave/PaperSpark-Kit02-手电筒魔法洞穴-彩色打印版-A4.pdf"
    },
    previewPages: [
      { page: "第 1 页", name: "神秘黑夜洞穴（前页遮罩）", desc: "6 个山洞/树洞/草丛窝/星空窗/海边洞/小帐篷 + 底部发现打勾清单" },
      { page: "第 2 页", name: "隐藏的魔法小伙伴（后页涂色）", desc: "家长 30 秒指南 + 粗线微笑长颈龙、小剑龙、睡觉小刺猬、星星精灵、小宝箱、抱花小橘猫" }
    ],
    accent: "sky",
    iconType: "flashlight"
  },
  {
    id: "03-icecream-shop",
    code: "Kit #03",
    title: "魔法冰淇淋小店",
    subtitle: "你当顾客点单，孩子当老板配料收星星币！在过家家里自然学会 1–5 点数。",
    ages: ["4", "5", "6"],
    ageLabel: "4–6 岁",
    pages: 2,
    duration: "15–25 分钟",
    prepMinutes: 4,
    effort: "straight-cut",
    effortLabel: "只剪直线",
    effortEmoji: "🟡",
    domains: ["math", "pretend", "art"],
    domainLabels: ["数理逻辑", "假装游戏", "艺术美育"],
    moodTags: ["角色扮演", "活泼互动"],
    pedagogy: ["维果茨基假装游戏", "蒙台梭利分类"],
    pedagogyNote: "呼应维果茨基的角色扮演理念：把“点数、分类、等价交换”藏进开小店的快乐剧情里，4 岁就能玩得停不下来。",
    interestTags: ["过家家开小店", "数数与分类", "涂色与手工"],
    keywords: [
      "冰淇淋", "过家家", "开店", "甜筒", "买卖", "数数", "点数", "数字",
      "分类", "颜色", "樱桃", "星星", "爱心", "饼干", "剪纸", "直线", "简单",
      "爱心萌可", "萌可", "涂色", "角色扮演", "金币", "星币", "做饭", "厨房"
    ],
    homeItems: ["普通 A4 纸 2 张", "儿童安全剪刀（全是大直方格）", "彩笔或蜡笔", "小信封 1 个（收好反复玩）"],
    parentQuestions: [
      "老板你好！我要一个有 2 个不同花纹的甜筒，你帮我挑哪两种口味？",
      "这次客人的订单一共要几个小配料？我们一起点着数一遍吧！",
      "如果只有 3 枚星星币，能买哪一张点单卡上的冰淇淋呢？"
    ],
    highlights: ["全部大块直线剪纸，4 岁小手也不易剪碎", "6 种不同花纹口味，黑白打印也能一眼分类", "含 6 张图形化点单卡 + 5 枚魔法星币"],
    liveUrl: "./kits/03-icecream-shop/index.html",
    pdfs: {
      bw: "./downloads/03-icecream-shop/PaperSpark-Kit03-魔法冰淇淋小店-黑白涂色版-A4.pdf",
      color: "./downloads/03-icecream-shop/PaperSpark-Kit03-魔法冰淇淋小店-彩色打印版-A4.pdf"
    },
    previewPages: [
      { page: "第 1 页", name: "冰淇淋柜台 & 点单卡", desc: "条纹雨棚操作台（2 个甜筒 + 1 个点心杯）+ 6 张不识字也能看懂的点单卡" },
      { page: "第 2 页", name: "超大直线剪纸配件页", desc: "12 个 6 种花纹冰淇淋球 + 8 个配料片（樱桃/星星/爱心/饼干棒）+ 5 枚星星币" }
    ],
    accent: "coral",
    iconType: "icecream"
  },
  {
    id: "04-animal-barber",
    code: "Kit #04",
    title: "小动物理发店",
    subtitle: "1 页 A4 搞定蒙氏渐进剪纸：短直线 → 长直线 → 斜线 → 大波浪，剪到红线就停！",
    ages: ["4", "5", "6"],
    ageLabel: "4–6 岁",
    pages: 1,
    duration: "10–15 分钟",
    prepMinutes: 2,
    effort: "straight-cut",
    effortLabel: "只剪直线",
    effortEmoji: "🟡",
    domains: ["art", "pretend"],
    domainLabels: ["艺术美育", "假装游戏"],
    moodTags: ["手感练习", "超快开玩"],
    pedagogy: ["蒙台梭利生活区", "错误控制"],
    pedagogyNote: "把剪刀练习拆成 4 级递进卡片（短直线 → 长直线 → 斜线 → 大波浪），并在额头上方内置「红线停」提示，孩子自己就能控制节奏！",
    interestTags: ["涂色与手工", "恐龙与探险", "过家家开小店"],
    keywords: [
      "剪纸", "剪刀", "理发", "理发店", "头发", "狮子", "小羊", "绵羊", "恐龙",
      "小猫", "手工", "蒙氏", "蒙台梭利", "直线", "波浪", "简单", "1页", "涂色",
      "佩奇", "乔治", "小猪佩奇", "过家家", "卷发"
    ],
    homeItems: ["普通 A4 纸 1 张", "儿童安全剪刀 1 把", "彩笔或蜡笔", "铅笔 1 支（可把长发纸条卷成卷发！）"],
    parentQuestions: [
      "今天小狮子想剪帅气的短头发，我们顺着虚线剪到红线就停，好不好？",
      "剪小恐龙斜线发型的时候，试着把左手拿的纸片微微歪一下，是不是更好剪？",
      "把小绵羊的长头发绕在铅笔上轻轻一卷，哇，变成什么新发型啦？"
    ],
    highlights: ["只需打印 1 页，剪两刀十字就变 4 张练习卡", "短直线 → 长直线 → 斜线 → 大波浪，循序渐进", "支持定制孩子小名：标题自动变成「XX的小动物理发店」"],
    liveUrl: "./kits/04-animal-barber/index.html",
    pdfs: {
      bw: "./downloads/04-animal-barber/PaperSpark-Kit04-小动物理发店-黑白涂色版-A4.pdf",
      color: "./downloads/04-animal-barber/PaperSpark-Kit04-小动物理发店-彩色打印版-A4.pdf"
    },
    previewPages: [
      { page: "第 1 页", name: "4 级动物剪发练习卡", desc: "小狮子（短直线）、小绵羊（长直线）、小恐龙（斜线酷发型）、小花猫（大波浪），含红线「停」控制与小小理发师署名栏" }
    ],
    accent: "mint",
    iconType: "barber"
  },
  {
    id: "05-color-camera",
    code: "Kit #05",
    title: "小小摄影师：挖洞找色彩",
    subtitle: "挖空 1 个大圆洞，把整间屋子和整个小区变成孩子眼里的复古取景器！",
    ages: ["4", "5", "6"],
    ageLabel: "4–6 岁",
    pages: 1,
    duration: "10–20 分钟",
    prepMinutes: 2,
    effort: "straight-cut",
    effortLabel: "剪 1 个洞",
    effortEmoji: "🟡",
    domains: ["art", "science"],
    domainLabels: ["艺术美育", "科学探索"],
    moodTags: ["户外观察", "超快开玩"],
    pedagogy: ["穆纳里艺术", "瑞吉欧观察"],
    pedagogyNote: "来自设计大师布鲁诺·穆纳里《幻想》的灵感：用最简单的取景框限制视线，孩子反而会重新惊喜地发现身边的色彩、材质与花纹。",
    interestTags: ["涂色与手工", "户外与自然", "数数与分类"],
    keywords: [
      "相机", "摄影", "拍照", "颜色", "色彩", "找颜色", "纹理", "户外", "寻宝",
      "观察", "艺术", "画画", "涂色", "简单", "1页", "挖洞", "萌可", "收集"
    ],
    homeItems: ["普通 A4 纸 1 张", "剪刀（家长帮忙挖中间圆洞）", "彩笔或蜡笔（给色卡打勾涂色）"],
    parentQuestions: [
      "透过这个小圆洞看一看，家里哪里藏着暖暖的黄色？",
      "把镜头凑近地板、衣服和石头，摸一摸它们的感觉一样吗？",
      "今天你“拍”到最神奇的一幅画面是什么？"
    ],
    highlights: ["只需打印 1 页、挖 1 个圆洞就能全屋/下楼玩", "内置 8 格颜色 + 材质 + 花纹寻宝任务单", "支持定制小名：「XX的魔法相机」"],
    liveUrl: "./kits/05-color-camera/index.html",
    pdfs: {
      bw: "./downloads/05-color-camera/PaperSpark-Kit05-小小摄影师挖洞找色彩-黑白涂色版-A4.pdf",
      color: "./downloads/05-color-camera/PaperSpark-Kit05-小小摄影师挖洞找色彩-彩色打印版-A4.pdf"
    },
    previewPages: [
      { page: "第 1 页", name: "复古相机取景框 & 寻宝色卡", desc: "大号可涂色相机挖洞取景 + 8 格颜色/材质/条纹观察任务单 + 小小摄影师署名" }
    ],
    accent: "sky",
    iconType: "camera"
  },
  {
    id: "06-snow-symmetry",
    code: "Kit #06",
    title: "冰雪实验室：六角雪花",
    subtitle: "剪出 6 角对称雪花，再在厨房用一小撮食盐把冰块“钓”起来！",
    ages: ["4", "5", "6"],
    ageLabel: "4–6 岁",
    pages: 2,
    duration: "20–30 分钟",
    prepMinutes: 3,
    effort: "fold-craft",
    effortLabel: "简单折剪",
    effortEmoji: "🟠",
    domains: ["science", "art", "math"],
    domainLabels: ["科学探索", "艺术美育", "数理逻辑"],
    moodTags: ["厨房实验", "冬日魔法"],
    pedagogy: ["蒙氏视觉辨别", "皮亚杰具象实验"],
    pedagogyNote: "通过折剪让孩子亲手发现“六角旋转对称”，再用 1 碗水 + 1 根棉线 + 1 撮盐直观感受“融化再结冰”的神奇物态变化。",
    interestTags: ["光影与魔法", "涂色与手工", "数数与分类"],
    keywords: [
      "冰雪", "雪花", "冰块", "盐", "钓鱼", "对称", "实验", "厨房", "冬天",
      "艾莎", "爱莎", "冰雪奇缘", "极光", "科学", "连连看", "剪纸", "魔法"
    ],
    homeItems: ["A4 纸 2 张", "儿童剪刀、胶棒", "1 碗凉水 + 2 块冰 + 1 根棉线 + 一撮食盐"],
    parentQuestions: [
      "展开纸片数一数，你的雪花一共有几个一模一样的角？",
      "为什么撒了一点点盐，棉线就能把滑溜溜的冰块钓起来？",
      "把剪好的雪花贴在极光夜空里，你还想给它画上什么？"
    ],
    highlights: ["精确 60° 六等份圆盘折剪模板", "含 4 步图解「食盐钓冰块」厨房小实验", "附「雪花找双胞胎」连连看 + 极光画板"],
    liveUrl: "./kits/06-snow-symmetry/index.html",
    pdfs: {
      bw: "./downloads/06-snow-symmetry/PaperSpark-Kit06-冰雪实验室六角雪花-黑白涂色版-A4.pdf",
      color: "./downloads/06-snow-symmetry/PaperSpark-Kit06-冰雪实验室六角雪花-彩色打印版-A4.pdf"
    },
    previewPages: [
      { page: "第 1 页", name: "六角雪花模板 & 冰盐实验", desc: "60° 径向折剪圆盘 + 4 步折法 + 食盐钓冰块图解实验卡" },
      { page: "第 2 页", name: "找双胞胎 & 极光冬日画板", desc: "4 对晶体连连看 + 自由涂画极光与粘贴雪花夜空" }
    ],
    accent: "sky",
    iconType: "snowflake"
  },
  {
    id: "07-shape-magic",
    code: "Kit #07",
    title: "几何变变变",
    subtitle: "用 9 个大号圆/方/三角魔法块，按影子轮廓拼城堡、火箭、小猫和小船！",
    ages: ["4", "5", "6"],
    ageLabel: "4–6 岁",
    pages: 3,
    duration: "15–30 分钟",
    prepMinutes: 4,
    effort: "straight-cut",
    effortLabel: "基础剪纸",
    effortEmoji: "🟡",
    domains: ["math", "art"],
    domainLabels: ["数理逻辑", "艺术美育"],
    moodTags: ["空间启蒙", "反复可玩"],
    pedagogy: ["福禄贝尔恩物", "蒙氏错误控制"],
    pedagogyNote: "呼应福禄贝尔经典恩物体系：基础几何形状是数学与艺术共同的语言，严格 1:1 等比的轮廓底板让孩子自己发现怎么旋转对齐才放得进去。",
    interestTags: ["数数与分类", "涂色与手工", "救援与小车"],
    keywords: [
      "几何", "形状", "拼图", "城堡", "火箭", "小猫", "小船", "圆形", "三角",
      "正方形", "长方形", "数学", "空间", "七巧板", "福禄贝尔", "积木", "反复玩",
      "拖拉机", "恐龙", "小鱼", "机器人", "蝴蝶", "松树"
    ],
    homeItems: ["普通或稍厚 A4 纸 3 张（打印选「实际大小 100%」）", "儿童安全剪刀", "彩笔或蜡笔", "小信封 1 个（装好 9 块反复玩）"],
    parentQuestions: [
      "小火箭的尖头需要什么形状？如果把三角形倒过来会变成什么？",
      "这 9 块图形里，哪两块合起来能变成一个新的大图形？",
      "照着第 3 页拼出小恐龙或拖拉机后，你能自己发明第 7 个造型考考我吗？"
    ],
    highlights: ["严格 1:1 物理毫米等比（附 5 cm 核对尺），剪下直接严丝合缝", "新增第 3 页：6 款创意拼图参考示例（拖拉机/小鱼/恐龙/松树/机器人/蝴蝶）", "9 个基础形状块，玩完装信封反复摆拼"],
    liveUrl: "./kits/07-shape-magic/index.html",
    pdfs: {
      bw: "./downloads/07-shape-magic/PaperSpark-Kit07-几何变变变-黑白涂色版-A4.pdf",
      color: "./downloads/07-shape-magic/PaperSpark-Kit07-几何变变变-彩色打印版-A4.pdf"
    },
    previewPages: [
      { page: "第 1 页", name: "4 张 1:1 影子轮廓拼图底板", desc: "小城堡（★）、小火箭（★）、几何小猫（★★）、扬帆小船（★★★），严格原大对应" },
      { page: "第 2 页", name: "9 个 1:1 几何魔法块 & 核对尺", desc: "标明物理尺寸（mm）与 5 cm 打印比例核对尺，剪下可直接严丝合缝摆上第 1 页" },
      { page: "第 3 页", name: "6 款创意拼图参考示例", desc: "农夫小拖拉机、游来游去的小鱼、微笑小恐龙、森林松树与太阳、机器人小伙伴、翩翩起舞的蝴蝶" }
    ],
    accent: "sun",
    iconType: "shapes"
  },
  {
    id: "08-nature-frame",
    code: "Kit #08",
    title: "下楼寻宝自然画框",
    subtitle: "零剪刀带出门！捡掉落的叶子、花瓣与小树枝贴成画，还能做树皮拓印！",
    ages: ["4", "5", "6"],
    ageLabel: "4–6 岁",
    pages: 1,
    duration: "20–40 分钟",
    prepMinutes: 1,
    effort: "zero-cut",
    effortLabel: "零剪刀",
    effortEmoji: "🟢",
    domains: ["art", "science"],
    domainLabels: ["艺术美育", "科学探索"],
    moodTags: ["户外散步", "零准备"],
    pedagogy: ["瑞吉欧自然美育", "蒙氏感官分类"],
    pedagogyNote: "把下楼散步变成一场感官采集之旅：对比深绿与浅绿、区分软硬触觉、用蜡笔躺平拓印树皮纹路，孩子自然爱上季节变化。",
    interestTags: ["户外与自然", "涂色与手工", "数数与分类"],
    keywords: [
      "户外", "自然", "树叶", "叶子", "花瓣", "寻宝", "散步", "公园", "树枝",
      "拓印", "树皮", "标本", "零剪刀", "简单", "1页", "植物", "收集", "佩奇"
    ],
    homeItems: ["普通 A4 纸 1 张", "透明胶带或双面胶", "蜡笔 1 支（第 6 格树皮拓印用）"],
    parentQuestions: [
      "我们来找两片不一样绿色的叶子，哪一片更像嫩嫩的新芽？",
      "这根小树枝长得像不像什么小动物或魔法棒？",
      "把纸贴在树干上用蜡笔轻轻涂，哇，纸上长出了什么花纹？"
    ],
    highlights: ["完全零剪刀、拿上胶带蜡笔就出门", "含 6 格分类画框 + 专属「树皮拓印魔法窗」", "倡导爱护草木：只捡地上自然掉落的小礼物"],
    liveUrl: "./kits/08-nature-frame/index.html",
    pdfs: {
      bw: "./downloads/08-nature-frame/PaperSpark-Kit08-下楼寻宝自然画框-黑白涂色版-A4.pdf",
      color: "./downloads/08-nature-frame/PaperSpark-Kit08-下楼寻宝自然画框-彩色打印版-A4.pdf"
    },
    previewPages: [
      { page: "第 1 页", name: "6 格自然标本画框", desc: "尖叶、圆叶/花瓣、深浅绿对比、软软触觉、小树枝/种子、树皮拓印魔法窗 + 地点日期留念栏" }
    ],
    accent: "mint",
    iconType: "leaf"
  },
  {
    id: "09-emotion-sprites",
    code: "Kit #09",
    title: "情绪小精灵：色彩魔法图鉴",
    subtitle: "6 对眼睛 + 6 张嘴巴自由拼出 36 种表情，再用红黄蓝三支蜡笔玩出混色魔法！",
    ages: ["4", "5", "6"],
    ageLabel: "4–6 岁",
    pages: 2,
    duration: "15–25 分钟",
    prepMinutes: 3,
    effort: "straight-cut",
    effortLabel: "只剪直线",
    effortEmoji: "🟡",
    domains: ["art", "pretend"],
    domainLabels: ["艺术美育", "假装游戏"],
    moodTags: ["情绪启蒙", "色彩魔法"],
    pedagogy: ["维果茨基情绪语言", "三原色艺术启蒙"],
    pedagogyNote: "把抽象的“开心、生气、平静、惊喜”变成可触摸的小精灵换脸零件和颜色魔法，帮孩子自然说出自己的感受。",
    interestTags: ["过家家开小店", "涂色与手工", "数数与分类"],
    keywords: [
      "情绪", "心情", "表情", "精灵", "颜色", "三原色", "混色", "萌可",
      "爱心萌可", "口袋书", "图鉴", "收集", "开心", "生气", "涂色", "简单"
    ],
    homeItems: ["普通 A4 纸 2 张", "儿童安全剪刀（全是大直线）", "红黄蓝三色蜡笔或彩笔", "小信封 1 个（装好 12 个表情零件）"],
    parentQuestions: [
      "今天你的心情像哪一个小精灵？帮它摆上合适的眼睛和嘴巴吧！",
      "如果把红色和黄色轻轻叠在一起涂，猜猜会变成什么颜色？",
      "小精灵生气的时候，我们可以陪它深呼吸几下？"
    ],
    highlights: ["6 对眼睛 + 6 张嘴巴组合出 36 种表情", "直观三原色混色公式（红+黄=橙、黄+蓝=绿、蓝+红=紫）", "含 4 张口袋情绪精灵收集图鉴卡"],
    liveUrl: "./kits/09-emotion-sprites/index.html",
    pdfs: {
      bw: "./downloads/09-emotion-sprites/PaperSpark-Kit09-情绪小精灵色彩魔法图鉴-黑白涂色版-A4.pdf",
      color: "./downloads/09-emotion-sprites/PaperSpark-Kit09-情绪小精灵色彩魔法图鉴-彩色打印版-A4.pdf"
    },
    previewPages: [
      { page: "第 1 页", name: "心情换脸舞台 & 三原色混色", desc: "大号小精灵脸盘 + 4 种情绪色彩卡 + 红黄蓝叠涂混色公式" },
      { page: "第 2 页", name: "12 块表情零件 & 口袋图鉴", desc: "6 对眼睛 + 6 张嘴巴直线卡 + 4 张情绪小精灵收集卡" }
    ],
    accent: "lavender",
    iconType: "emotion"
  },
  {
    id: "10-dino-footprints",
    code: "Kit #10",
    title: "恐龙足迹大侦探",
    subtitle: "零剪刀！观察脚印连线找恐龙主人、玩规律推理，再盲指 3 张故事卡编冒险！",
    ages: ["4", "5", "6"],
    ageLabel: "4–6 岁",
    pages: 2,
    duration: "15–20 分钟",
    prepMinutes: 1,
    effort: "zero-cut",
    effortLabel: "零剪刀",
    effortEmoji: "🟢",
    domains: ["science", "math", "art"],
    domainLabels: ["科学探索", "数理逻辑", "艺术美育"],
    moodTags: ["推理破案", "编故事"],
    pedagogy: ["蒙氏观察分类", "皮亚杰序列推理"],
    pedagogyNote: "从足迹的脚趾数量、圆尖形态出发推理动物体型，再通过故事骰子卡激发表达与想象力，完全零剪刀即可开玩。",
    interestTags: ["恐龙与探险", "数数与分类", "涂色与手工"],
    keywords: [
      "恐龙", "脚印", "足迹", "侦探", "暴龙", "长颈龙", "三角龙", "翼龙",
      "推理", "连线", "规律", "骰子", "编故事", "零剪刀", "简单", "佩奇", "乔治"
    ],
    homeItems: ["普通 A4 纸 2 张", "彩笔或铅笔", "1 颗普通骰子（没有也能闭眼指着玩！）"],
    parentQuestions: [
      "数一数这个脚印有几个脚趾，它是尖尖的还是圆圆胖胖的？",
      "挑战 A 的规律是“圆、尖、圆、尖”，猜猜下一个是谁？",
      "扔出 3 个神秘地点，把它们串成一个好玩的小恐龙故事吧！"
    ],
    highlights: ["完全零剪刀，打出来配一支笔就能玩", "含脚印配对推理 + 2 道 AB/AAB 规律挑战", "附 6 张恐龙故事骰子卡与森林探险画板"],
    liveUrl: "./kits/10-dino-footprints/index.html",
    pdfs: {
      bw: "./downloads/10-dino-footprints/PaperSpark-Kit10-恐龙足迹大侦探-黑白涂色版-A4.pdf",
      color: "./downloads/10-dino-footprints/PaperSpark-Kit10-恐龙足迹大侦探-彩色打印版-A4.pdf"
    },
    previewPages: [
      { page: "第 1 页", name: "足迹找主人 & 规律推理", desc: "4 组恐龙脚印连线 + AB/AAB 序列找规律挑战" },
      { page: "第 2 页", name: "故事骰子卡 & 森林画板", desc: "6 张编号冒险地点卡（火山/泥坑/果子/恐龙蛋/彩虹河/山洞）+ 探险画板" }
    ],
    accent: "mint",
    iconType: "footprint"
  },
  {
    id: "11-sound-rhythm",
    code: "Kit #11",
    title: "声音从哪里来？传声筒与节奏卡",
    subtitle: "零剪刀！2 个纸杯做悄悄话电话，再跟着 4 拍子身体打击乐图谱全家合奏！",
    ages: ["4", "5", "6"],
    ageLabel: "4–6 岁",
    pages: 2,
    duration: "15–25 分钟",
    prepMinutes: 2,
    effort: "zero-cut",
    effortLabel: "零剪刀",
    effortEmoji: "🟢",
    domains: ["science", "art", "math"],
    domainLabels: ["科学探索", "艺术美育", "数理逻辑"],
    moodTags: ["全家合奏", "科学实验"],
    pedagogy: ["瑞吉欧多感官", "奥尔夫节奏启蒙"],
    pedagogyNote: "把看不见的“声音振动”变成手摸得到的纸杯电话抖动，再借助 4 拍子图形乐谱培养节奏感与数拍能力。",
    interestTags: ["数数与分类", "涂色与手工", "过家家开小店"],
    keywords: [
      "声音", "音乐", "节奏", "拍手", "纸杯", "电话", "传声筒", "实验",
      "科学", "振动", "悄悄话", "零剪刀", "简单", "打击乐", "亲子", "合奏"
    ],
    homeItems: ["普通 A4 纸 2 张", "2 个纸杯 + 2–3 米长棉线 + 牙签 2 根", "彩笔（给声音轻/响画圈）"],
    parentQuestions: [
      "把手轻轻放在自己喉咙上说话，是不是感觉麻麻的在抖动？",
      "把纸杯电话的棉线放松，对面的悄悄话还能传过来吗？",
      "我们来用“慢乌龟”和“快兔子”两种速度拍同一段节奏！"
    ],
    highlights: ["完全零剪刀，4 步图解做好纸杯悄悄话电话", "含 8 项家里「轻/响」声音大侦探打卡单", "4 关渐进身体打击乐节奏谱 + 小小作曲家空白条"],
    liveUrl: "./kits/11-sound-rhythm/index.html",
    pdfs: {
      bw: "./downloads/11-sound-rhythm/PaperSpark-Kit11-声音从哪里来传声筒与节奏卡-黑白涂色版-A4.pdf",
      color: "./downloads/11-sound-rhythm/PaperSpark-Kit11-声音从哪里来传声筒与节奏卡-彩色打印版-A4.pdf"
    },
    previewPages: [
      { page: "第 1 页", name: "纸杯电话 & 声音大侦探", desc: "4 步声学实验图解 + 8 项「轻/响」声音辨别清单" },
      { page: "第 2 页", name: "4 拍子身体打击乐图谱", desc: "拍手/跺脚/拍桌/休息 4 关合奏图谱 + 自由创作条" }
    ],
    accent: "sun",
    iconType: "music"
  },
  {
    id: "12-shadow-theater",
    code: "Kit #12",
    title: "睡前影子剧场：手影与故事舞台",
    subtitle: "关灯把手机手电筒照向白墙：学 4 个经典手影，再用 6 个剪影木偶演皮影戏！",
    ages: ["4", "5", "6"],
    ageLabel: "4–6 岁",
    pages: 2,
    duration: "10–20 分钟",
    prepMinutes: 3,
    effort: "straight-cut",
    effortLabel: "剪大轮廓",
    effortEmoji: "🟡",
    domains: ["science", "art", "pretend"],
    domainLabels: ["科学探索", "艺术美育", "假装游戏"],
    moodTags: ["睡前惊喜", "光影故事"],
    pedagogy: ["瑞吉欧光影叙事", "皮亚杰因果探索"],
    pedagogyNote: "关灯后只需要一束手机光和一面墙，让孩子亲眼发现“距离改变影子大小”，同时在讲故事中锻炼语言表达。",
    interestTags: ["光影与魔法", "恐龙与探险", "救援与小车"],
    keywords: [
      "影子", "手影", "剧场", "皮影", "睡前", "手电筒", "光影", "故事",
      "小兔", "小狗", "小鸟", "蜗牛", "恐龙", "城堡", "月亮", "魔法", "冰雪"
    ],
    homeItems: ["A4 纸 2 张", "手机手电筒 + 一面白墙", "剪刀、透明胶带、吸管或筷子（第 2 页木偶用）"],
    parentQuestions: [
      "把手慢慢靠近手电筒，墙上的小兔变成了什么样？",
      "想让影子变小变清晰，小手应该往哪边移动？",
      "今晚小恐龙、弯弯月亮和小汽车之间发生了什么睡前故事？"
    ],
    highlights: ["附 4 个零门槛经典手影教学（小鸟/小狗/小兔/蜗牛）", "6 个大轮廓透光剪影木偶（恐龙/城堡/小猫/月亮/小车/云朵）", "支持定制小名：「XX的睡前影子剧场」"],
    liveUrl: "./kits/12-shadow-theater/index.html",
    pdfs: {
      bw: "./downloads/12-shadow-theater/PaperSpark-Kit12-睡前影子剧场手影与故事舞台-黑白涂色版-A4.pdf",
      color: "./downloads/12-shadow-theater/PaperSpark-Kit12-睡前影子剧场手影与故事舞台-彩色打印版-A4.pdf"
    },
    previewPages: [
      { page: "第 1 页", name: "4 个经典睡前手影教学", desc: "飞翔小鸟、汪汪小狗、蹦跳小兔、慢吞吞蜗牛 + 光影距离小实验" },
      { page: "第 2 页", name: "6 个剪影故事木偶", desc: "长颈小恐龙、魔法城堡、圆滚滚小猫、弯弯月亮船、小小救援车、微笑软云朵" }
    ],
    accent: "sky",
    iconType: "shadow"
  }
];

window.PAPERSPARK_BOOKS = [
  {
    id: "montessori",
    author: "玛丽亚·蒙台梭利",
    book: "《童年的秘密》《吸收性心智》",
    principle: "孤立难度 · 错误控制",
    takeaway: "每次只让孩子聚焦 1 个小目标，比如剪纸就只剪大直线；同时让道具本身告诉孩子对错，少说“不对”。",
    pitfall: "避坑：不要在一张纸上同时考孩子精细剪弧线、识字和多步推理，容易产生挫败感。",
    kitIds: ["04-animal-barber", "03-icecream-shop", "01-rescue-bridge"]
  },
  {
    id: "reggio",
    author: "洛里斯·马拉古齐（瑞吉欧）",
    book: "《儿童的一百种语言》",
    principle: "光影 · 自然 · 多感官表达",
    takeaway: "孩子不只是用语言学习，也用光影、声音、触摸和涂鸦思考。手机手电筒 + 两张白纸就能开启科学魔术。",
    pitfall: "避坑：别急着给孩子背诵“光的透射”名词，先陪她猜一猜、惊呼一次，好奇心比名词珍贵十倍。",
    kitIds: ["02-flashlight-cave", "12-shadow-theater", "11-sound-rhythm", "08-nature-frame"]
  },
  {
    id: "vygotsky",
    author: "列夫·维果茨基",
    book: "《思维与语言》",
    principle: "最近发展区 · 假装游戏",
    takeaway: "4–6 岁最好的综合课堂就是“过家家”！在开小店和救援剧情里，孩子愿意主动挑战比平时高一点的小任务。",
    pitfall: "避坑：别包办代替，也别突然拔高难度；家长只需要当“温柔的脚手架”，递一个眼神或一句提问。",
    kitIds: ["09-emotion-sprites", "03-icecream-shop", "01-rescue-bridge"]
  },
  {
    id: "piaget",
    author: "让·皮亚杰",
    book: "《儿童心理发展》",
    principle: "前运算阶段 · 具象操作",
    takeaway: "2–7 岁孩子靠眼睛看、双手摸来理解世界，且充满“万物有灵”的童心（小动物需要被拯救、会睡觉做梦）。",
    pitfall: "避坑：避免抽象纯文字规则，多用拟人故事和可以直接摆弄、折压的实体卡片。",
    kitIds: ["10-dino-footprints", "02-flashlight-cave", "12-shadow-theater"]
  },
  {
    id: "froebel",
    author: "弗里德里希·福禄贝尔",
    book: "《人的教育》（恩物体系）",
    principle: "最简几何长出万物",
    takeaway: "圆、方、三角是最基础的数学与艺术共同语言。先摸熟悉形状，再自由拼出城堡、小猫和恐龙。",
    pitfall: "避坑：不要急着要求孩子拼得和标准答案一模一样，允许“四不像的创意飞船”。",
    kitIds: ["07-shape-magic", "06-snow-symmetry", "01-rescue-bridge"]
  },
  {
    id: "munari",
    author: "布鲁诺·穆纳里 & 赫尔维·杜莱",
    book: "《幻想》&《点点点》",
    principle: "一张纸本身就是魔法",
    takeaway: "在纸上挖一个洞、折一道波浪、透一束光，零复杂手工却能释放极高的艺术想象力与参与感。",
    pitfall: "避坑：不要追求“必须剪得像印刷品”，留白越大，孩子涂鸦创造的空间就越大。",
    kitIds: ["05-color-camera", "04-animal-barber", "02-flashlight-cave"]
  }
];

window.PAPERSPARK_UPCOMING = [
  {
    code: "Kit #13",
    title: "纸飞机空气动力学实验室",
    pages: "2 页 A4",
    effort: "🟢 零剪刀",
    desc: "两种精确印好编号折痕的纸飞机（滑翔款 vs 飞镖款），搭配起飞线与客厅/走廊飞行距离比拼表！",
    tags: ["救援与小车", "科学探索", "零剪刀"]
  },
  {
    code: "Kit #14",
    title: "小小地图师：画一张我家寻宝图",
    pages: "2 页 A4",
    effort: "🟢 零剪刀",
    desc: "从俯视角度画出床、沙发、桌子，贴上「宝藏小旗子」让爸爸妈妈照着地图在家里找隐藏小贴纸！",
    tags: ["数数与分类", "恐龙与探险", "空间启蒙"]
  },
  {
    code: "Kit #15",
    title: "魔法睡莲：水里自动开花的纸花",
    pages: "2 页 A4",
    effort: "🟡 剪大轮廓",
    desc: "涂好色剪下纸花把花瓣向内折拢，放进浅水盘里——花瓣竟会自己一瓣一瓣缓缓绽放（毛细现象）！",
    tags: ["光影与魔法", "科学探索", "涂色与手工"]
  },
  {
    code: "Kit #16",
    title: "对称画一半：蝴蝶与瓢虫美术馆",
    pages: "1 页 A4",
    effort: "🟢 零剪刀",
    desc: "左边已经画好一半蝴蝶、瓢虫和魔法盾牌，邀请孩子对照中轴线在右边补完另一半并自由对称涂色！",
    tags: ["涂色与手工", "数数与分类", "艺术美育"]
  }
];
