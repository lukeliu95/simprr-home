export type Project = {
  slug: string
  name: string
  title: string
  summary: string
  cover?: string
  url?: string
  sections: { heading: string; text: string }[]
}

// 只登记愿意对外展示的项目，不扫描本地文件夹。
export const projects: Project[] = [
  {
    slug: 'agrihelp',
    name: 'AgriHelp',
    title: '家庭种菜指南',
    summary: '朝北的阳台，能种什么菜？\n种一盆小番茄，要准备多少土？',
    cover: '/agrihelp-tomato.webp',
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

export type Work = {
  name: string
  summary: string
} & ({ site: string; repo?: string } | { site?: string; repo: string })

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
        name: 'GitMap',
        summary: '把 GitHub 项目的代码读成业务说明和流程图。',
        site: 'https://gitmap.simprr.com/',
        repo: 'GitMap',
      },
      {
        name: 'PM-Quill',
        summary: '写代码之前，先想清楚要为谁解决什么问题。',
        site: 'https://pm.simprr.com/',
        repo: 'PM-Quill',
      },
      {
        name: 'PromptDeck',
        summary: '按职业和工作场景找一张能直接用的提示词卡片。',
        site: 'https://promptdeck.simprr.com/',
      },
      {
        name: 'Shipyard',
        summary: '把开发日志整理成适合不同平台的文章。',
        site: 'https://shipyard.simprr.com/',
        repo: 'Shipyard',
      },
      {
        name: 'Constellate',
        summary: '用你在 X 上公开关注的账号，画一张兴趣画像。',
        site: 'https://cx.simprr.com/',
      },
      {
        name: 'humane-product',
        summary: '给做产品的编程助手一套设计和验收方法。',
        repo: 'humane-product',
      },
    ],
  },
  {
    category: '日常工具',
    items: [
      {
        name: 'MiniUSB',
        summary: '用一根数据线，把旧 iPad 变成 Mac 的第二块屏幕。',
        repo: 'MiniUSB',
      },
      {
        name: '小灯塔',
        summary: '在 Mac 上和孩子约定玩游戏、看视频的时间。',
        repo: 'little-beacon',
      },
      {
        name: 'KidGuard',
        summary: '在浏览器里拦住让孩子分心的游戏和短视频网站。',
        repo: 'kid-guard',
      },
      {
        name: '花在哪里了',
        summary: '拍下购物小票，按周、按月看钱花在了哪里。',
        repo: 'receipt-insight',
      },
      {
        name: 'BG TAPE',
        summary: '用磁带机样式的播放器听 YouTube 背景音乐。',
        site: 'https://bg-tape-player.vercel.app/',
      },
      {
        name: 'LuckyBGM',
        summary: '把专注音乐和番茄计时器放在一起。',
        repo: 'LukcyBGM',
      },
    ],
  },
  {
    category: '学习与阅读',
    items: [
      {
        name: '明读',
        summary: '把长视频和访谈整理成可以按主题阅读的文章。',
        site: 'https://lucid.simprr.com/zh',
        repo: 'lucid',
      },
      {
        name: 'EchoSpeak',
        summary: '在 Mac 上每天花 20 分钟练习英语听力和口语。',
        repo: 'echospeak-ai',
      },
      {
        name: '趋势信号',
        summary: '从 X 的信息流里挑出值得细读的帖子。',
        repo: 'twitterAnt',
      },
      {
        name: '命记学堂',
        summary: '用七关小游戏认识五行、干支和八字排盘。',
        site: 'https://bz.simprr.com/',
      },
    ],
  },
  {
    category: '游戏与实验',
    items: [
      {
        name: '蚂蚁之家',
        summary: '在屏幕上画出两队蚂蚁，看红蓝两群如何交锋。',
        site: 'https://ant-home.vercel.app/',
      },
      {
        name: '山金矿工',
        summary: '挥动矿镐敲开矿石，看看里面藏着什么宝石。',
        site: 'https://goldminer.simprr.com/',
        repo: 'mountain-gold-miner',
      },
      {
        name: 'BLACKTIDE',
        summary: '在海角的掩体里，守住一波又一波涌来的黑潮。',
        site: 'https://blacktide.simprr.com/',
        repo: 'blacktide-siege-of-the-last-cape',
      },
      {
        name: '我是一个农民',
        summary: '观察四个智能体如何分工，照料一座虚拟植物实验室。',
        repo: 'I-am-a-farmer',
      },
      {
        name: 'RA2 Commander',
        summary: '让多个智能体分工指挥一场即时战略游戏。',
        repo: 'ra2-commander',
      },
    ],
  },
  {
    category: '小说',
    items: [
      {
        name: '零点一元',
        summary: '当一杯水的钱就能买下惊人的算力，世界会怎样？',
        site: 'https://01.simprr.com/web/novel',
        repo: 'zero-one-yuan',
      },
      {
        name: '第二次署名',
        summary: '重回博士开题前，她决定拿回被抹去的署名。',
        site: 'https://02.simprr.com/#read',
        repo: 'the-second-signature',
      },
      {
        name: '报恩这件小事',
        summary: '江苏南通，一个初三少年和一条白鳝的报恩故事。',
        site: 'https://03.simprr.com/#story',
        repo: 'baoen-zhe-jian-xiao-shi',
      },
    ],
  },
]

export function repoUrl(repo: string) {
  return `https://github.com/lukeliu95/${repo}`
}
