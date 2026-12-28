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
    pages: 2,
    duration: "15–25 分钟",
    prepMinutes: 4,
    effort: "straight-cut",
    effortLabel: "基础剪纸",
    effortEmoji: "🟡",
    domains: ["math", "art"],
    domainLabels: ["数理逻辑", "艺术美育"],
    moodTags: ["空间启蒙", "反复可玩"],
    pedagogy: ["福禄贝尔恩物", "蒙氏错误控制"],
    pedagogyNote: "呼应福禄贝尔经典恩物体系：基础几何形状是数学与艺术共同的语言，轮廓底板让孩子自己发现怎么旋转对齐才放得进去。",
    interestTags: ["数数与分类", "涂色与手工", "救援与小车"],
    keywords: [
      "几何", "形状", "拼图", "城堡", "火箭", "小猫", "小船", "圆形", "三角",
      "正方形", "长方形", "数学", "空间", "七巧板", "福禄贝尔", "积木", "反复玩"
    ],
    homeItems: ["普通或稍厚 A4 纸 2 张", "儿童安全剪刀", "彩笔或蜡笔", "小信封 1 个（装好 9 块反复玩）"],
    parentQuestions: [
      "小火箭的尖头需要什么形状？如果把三角形倒过来会变成什么？",
      "这 9 块图形里，哪两块合起来能变成一个新的大图形？",
      "不用看轮廓图，你能用它们拼出一只恐龙或汽车考考我吗？"
    ],
    highlights: ["4 张渐进式影子轮廓底板（城堡/火箭/小猫/小船）", "9 个超大号基础形状块，玩完装信封反复拼", "支持定制小名：「XX的几何魔法板」"],
    liveUrl: "./kits/07-shape-magic/index.html",
    pdfs: {
      bw: "./downloads/07-shape-magic/PaperSpark-Kit07-几何变变变-黑白涂色版-A4.pdf",
      color: "./downloads/07-shape-magic/PaperSpark-Kit07-几何变变变-彩色打印版-A4.pdf"
    },
    previewPages: [
      { page: "第 1 页", name: "4 张影子轮廓拼图底板", desc: "小城堡（★）、小火箭（★）、几何小猫（★★）、扬帆小船（★★★）" },
      { page: "第 2 页", name: "9 个超大号几何魔法块", desc: "大小正方形/长方形/三角形/圆形配件 + 自由发明挑战提示" }
    ],
    accent: "sun",
    iconType: "shapes"
  },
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
    kitIds: ["02-flashlight-cave", "08-nature-frame", "05-color-camera"]
  },
  {
    id: "vygotsky",
    author: "列夫·维果茨基",
    book: "《思维与语言》",
    principle: "最近发展区 · 假装游戏",
    takeaway: "4–6 岁最好的综合课堂就是“过家家”！在开小店和救援剧情里，孩子愿意主动挑战比平时高一点的小任务。",
    pitfall: "避坑：别包办代替，也别突然拔高难度；家长只需要当“温柔的脚手架”，递一个眼神或一句提问。",
    kitIds: ["04-animal-barber", "03-icecream-shop", "01-rescue-bridge"]
  },
  {
    id: "piaget",
    author: "让·皮亚杰",
    book: "《儿童心理发展》",
    principle: "前运算阶段 · 具象操作",
    takeaway: "2–7 岁孩子靠眼睛看、双手摸来理解世界，且充满“万物有灵”的童心（小动物需要被拯救、会睡觉做梦）。",
    pitfall: "避坑：避免抽象纯文字规则，多用拟人故事和可以直接摆弄、折压的实体卡片。",
    kitIds: ["02-flashlight-cave", "01-rescue-bridge"]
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
    code: "Kit #09",
    title: "情绪小精灵：色彩魔法图鉴",
    pages: "2 页 A4",
    effort: "🟡 只剪直线",
    desc: "把开心、生气、害羞、惊喜变成可爱小精灵，自由拼换表情 + 三原色混色小游戏，折成口袋收集图鉴！",
    tags: ["过家家开小店", "涂色与手工", "情绪表达"]
  },
  {
    code: "Kit #10",
    title: "恐龙足迹大侦探",
    pages: "2 页 A4",
    effort: "🟢 零剪刀",
    desc: "观察三趾脚印、大圆脚印和小爪印，连线推理找到隐藏的主人，再摇自制“故事骰子”一起编恐龙冒险！",
    tags: ["恐龙与探险", "数数与分类", "观察推理"]
  },
  {
    code: "Kit #11",
    title: "声音从哪里来？传声筒与节奏卡",
    pages: "2 页 A4",
    effort: "🟢 零剪刀",
    desc: "2 个纸杯 + 1 根棉线体验“声音振动传声”，搭配 4 拍子图形身体打击乐卡片（拍手/跺脚/轻轻敲桌）。",
    tags: ["科学探索", "艺术美育", "音乐节奏"]
  },
  {
    code: "Kit #12",
    title: "睡前影子剧场：手影与故事舞台",
    pages: "2 页 A4",
    effort: "🟡 剪大轮廓",
    desc: "瑞吉欧光影叙事：关灯对着白墙照出小狗、飞鸟、兔子手影和原创剪影小角色，把睡前 10 分钟变成魔法剧场！",
    tags: ["光影与魔法", "睡前惊喜", "角色扮演"]
  }
];
