type ProjectPreview = {
  slug: string
  name: string
  summary: string
  cover: string
  illustration: string
}

export type Project = ProjectPreview & {
  title: string
  url?: string
  sections: { heading: string; text: string }[]
}

// 只登记愿意对外展示的项目，不扫描本地文件夹。
export const projects: Project[] = [
  {
    slug: 'agrihelp',
    name: 'AgriHelp',
    title: '家庭种菜指南',
    summary: '按阳台的光照选菜，查阅 16 种蔬菜和香草的种植步骤，再用花盆尺寸算出要买多少土。',
    cover: '/agrihelp-tomato.webp',
    illustration: '挂着果实和黄花的番茄枝',
    url: process.env.NODE_ENV === 'development' && process.env.AGRIHELP_LOCAL_URL
      ? process.env.AGRIHELP_LOCAL_URL
      : process.env.AGRIHELP_URL,
    sections: [
      {
        heading: '家里哪儿能种菜？',
        text: '南向阳台、背阴阳台、窗台和厨房，能种的菜各有不同。按空间和每天的日照时长，从 6 套方案里挑一套适合家里的。',
      },
      {
        heading: '第一盆种什么？',
        text: '从生菜、小番茄到小葱，16 种蔬菜和香草都写明了适宜温度、盆深和光照要求。从播种到采收，每一步都能查到。',
      },
      {
        heading: '要买多少土？',
        text: '选长方形种植箱或圆形花盆，填尺寸就能算出土量。比如长 50 厘米、宽 20 厘米的种植箱，填土 18 厘米深，需要 18 升土。',
      },
    ],
  },
]

export function projectHref(project: Project) {
  return project.url || `/projects/${project.slug}`
}

export type Work = ProjectPreview &
  ({ site: string; repo?: string } | { site?: string; repo: string })

export type WorkGroup = {
  category: string
  items: Work[]
}

// 外部作品直接链接到原站或公开仓库，不为它们生成空白详情页。
export const catalog: WorkGroup[] = [
  {
    category: '产品与创作',
    items: [
      {
        slug: 'gitmap',
        name: 'GitMap',
        summary: '贴上 GitHub 仓库地址，用一张流程图看懂用户能做什么、数据怎么走。',
        cover: '/works/gitmap.webp',
        illustration: '放大镜下的折叠地图',
        site: 'https://gitmap.simprr.com/',
        repo: 'GitMap',
      },
      {
        slug: 'pm-quill',
        name: 'PM-Quill',
        summary: '把一个模糊的产品想法写成需求说明，比较技术方案、工作量和风险，再拆成开发任务。',
        cover: '/works/pm-quill.webp',
        illustration: '羽毛笔、墨水瓶和封蜡信笺',
        site: 'https://pm.simprr.com/',
        repo: 'PM-Quill',
      },
      {
        slug: 'promptdeck',
        name: 'PromptDeck',
        summary: '按职业和任务找一张提示词卡片，填入自己的材料就能用。',
        cover: '/works/promptdeck.webp',
        illustration: '扇形展开的卡片与金钥匙',
        site: 'https://promptdeck.simprr.com/',
      },
      {
        slug: 'shipyard',
        name: 'Shipyard',
        summary: '把每天的开发记录、遇到的问题和产品想法整理成文章，再按不同平台的读者调整写法。',
        cover: '/works/shipyard.webp',
        illustration: '从航海日志中驶出的帆船',
        site: 'https://shipyard.simprr.com/',
        repo: 'Shipyard',
      },
      {
        slug: 'constellate',
        name: 'Constellate',
        summary: '根据你在 X 上公开关注的账号，画一张可以分享给朋友的兴趣地图。',
        cover: '/works/constellate.webp',
        illustration: '标着星座的天球仪',
        site: 'https://cx.simprr.com/',
      },
      {
        slug: 'humane-product',
        name: 'humane-product',
        summary: '让编程助手沿着用户的操作步骤检查界面，删掉多余功能，改写难懂的提示。',
        cover: '/works/humane-product.webp',
        illustration: '手持圆规在图纸上作图',
        repo: 'humane-product',
      },
    ],
  },
  {
    category: '日常工具',
    items: [
      {
        slug: 'miniusb',
        name: 'MiniUSB',
        summary: '用数据线把 iPad 接上 Mac，在 Safari 里打开接收页，让旧平板变成第二块屏幕。',
        cover: '/works/miniusb.webp',
        illustration: '用红色数据线相连的电脑和平板',
        repo: 'MiniUSB',
      },
      {
        slug: 'little-beacon',
        name: '小灯塔',
        summary: '孩子在约定时间外玩游戏、看视频时，Mac 会先提醒，再关闭游戏或网页。',
        cover: '/works/little-beacon.webp',
        illustration: '海礁上的红白灯塔',
        repo: 'little-beacon',
      },
      {
        slug: 'bg-tape',
        name: 'BG TAPE',
        summary: '把 YouTube 当作背景播放器，在一台复古磁带机上选曲、调音量，给工作或阅读配点声音。',
        cover: '/works/bg-tape.webp',
        illustration: '磁带从黑色卡带里垂下来',
        site: 'https://bg-tape-player.vercel.app/',
      },
      {
        slug: 'luckybgm',
        name: 'LuckyBGM',
        summary: '选一段背景音乐，设好番茄钟，开始一轮专注。音乐和计时放在一处，写作时少切换一个窗口。',
        cover: '/works/luckybgm.webp',
        illustration: '戴着耳机的番茄计时器',
        repo: 'LukcyBGM',
      },
    ],
  },
  {
    category: '学习与阅读',
    items: [
      {
        slug: 'lucid',
        name: '明读',
        summary: '没时间看完一场长访谈？按人物或主题找到感兴趣的内容，先读要点，再展开看完整解读。',
        cover: '/works/lucid.webp',
        illustration: '书页间飞出的纸鹤',
        site: 'https://lucid.simprr.com/zh',
        repo: 'lucid',
      },
      {
        slug: 'echospeak',
        name: 'EchoSpeak',
        summary: '在 Mac 上练英语。每天花 20 分钟听、跟读、对话，开口就能收到纠音反馈。',
        cover: '/works/echospeak.webp',
        illustration: '停在麦克风上的鸣鸟',
        repo: 'echospeak-ai',
      },
      {
        slug: 'trend-signal',
        name: '趋势信号',
        summary: '浏览 X 时，扩展会从不断刷新的帖子里挑出值得细读的内容，在原处显示摘要。',
        cover: '/works/trend-signal.webp',
        illustration: '望远镜与飞燕',
        repo: 'twitterAnt',
      },
      {
        slug: 'mingji',
        name: '命记学堂',
        summary: '用七关小游戏认识一张八字盘。从五行和干支开始，转动星图、点开讲解，逐步学会读盘。',
        cover: '/works/mingji.webp',
        illustration: '带有指针的传统罗盘',
        site: 'https://bz.simprr.com/',
      },
    ],
  },
  {
    category: '游戏与实验',
    items: [
      {
        slug: 'ant-house',
        name: '蚂蚁之家',
        summary: '画出红蓝两群蚂蚁，看它们相遇、交战。换个起点，哪一群能占上风？',
        cover: '/works/ant-house.webp',
        illustration: '叶片上迎面相遇的两只蚂蚁',
        site: 'https://ant-home.vercel.app/',
      },
      {
        slug: 'goldminer',
        name: '山金矿工',
        summary: '用鼠标挥镐，或在镜头前握拳做出挥动的动作。敲开落下的矿石，看看能找到哪种宝石。',
        cover: '/works/goldminer.webp',
        illustration: '矿镐与露出宝石的矿石',
        site: 'https://goldminer.simprr.com/',
        repo: 'mountain-gold-miner',
      },
      {
        slug: 'blacktide',
        name: 'BLACKTIDE',
        summary: '一款在浏览器里玩的第一人称射击游戏。你守在最后一座海角的掩体里，面对从海里一波波涌来的敌人。',
        cover: '/works/blacktide.webp',
        illustration: '巨浪中的海岸掩体',
        site: 'https://blacktide.simprr.com/',
        repo: 'blacktide-siege-of-the-last-cape',
      },
      {
        slug: 'farmer-lab',
        name: '我是一个农民',
        summary: '四个智能体分工照料一座虚拟植物实验室。看它们如何决定浇水、补光和施肥，又怎样从判断失误中学习。',
        cover: '/works/farmer-lab.webp',
        illustration: '玻璃罩里的幼苗与温度计',
        repo: 'I-am-a-farmer',
      },
      {
        slug: 'ra2-commander',
        name: 'RA2 Commander',
        summary: '让多个智能体一起指挥《红色警戒 2》网页版，对战电脑。坐在指挥席旁，观察它们如何配合。',
        cover: '/works/ra2-commander.webp',
        illustration: '战术地图上的野战电台',
        repo: 'ra2-commander',
      },
    ],
  },
  {
    category: '小说',
    items: [
      {
        slug: 'zero-one',
        name: '零点一元',
        summary: '算力降价后的六个月里，一名被裁的工程师、一个十九岁的年轻人和一家软件公司的创始人，各自寻找出路。',
        cover: '/works/zero-one.webp',
        illustration: '微处理器上的一枚铜币',
        site: 'https://01.simprr.com/web/novel',
        repo: 'zero-one-yuan',
      },
      {
        slug: 'second-signature',
        name: '第二次署名',
        summary: '她回到博士开题前，决定把自己被抹去的名字写回项目书。这一次，她留下录音，备份证据，也找到了同伴。',
        cover: '/works/second-signature.webp',
        illustration: '钢笔与红丝带束起的手稿',
        site: 'https://02.simprr.com/#read',
        repo: 'the-second-signature',
      },
      {
        slug: 'baoen',
        name: '报恩这件小事',
        summary: '江苏南通，初三少年林知行遇到了一条来报恩的白鳝。一桩本该走向悲剧的意外，转成了江南春末的轻喜剧。',
        cover: '/works/baoen.webp',
        illustration: '荷叶旁游动的白鳝',
        site: 'https://03.simprr.com/#story',
        repo: 'baoen-zhe-jian-xiao-shi',
      },
    ],
  },
]

export function repoUrl(repo: string) {
  return `https://github.com/lukeliu95/${repo}`
}
