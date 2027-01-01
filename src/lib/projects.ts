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
