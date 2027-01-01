import type { NextConfig } from 'next'
import garden from './garden/index.json'

const guide = '/projects/agrihelp'
const chineseLinks = [
  ['/zh', guide],
  ['/zh/search', guide + '#search'],
  ['/zh/tools/soil-volume', guide + '#soil'],
  ['/zh/crops/lettuce', guide + '/vegetables/lettuce'],
  ['/zh/crops/cucumber', guide + '/vegetables/cucumber'],
  ['/zh/crops/pepper', guide + '/vegetables/chili-pepper'],
  ['/zh/crops/tomato', guide + '/vegetables/cherry-tomato'],
  ...garden.questions.map(({ slug }) => ['/zh/guides/' + slug, guide + '/questions/' + slug]),
  ...garden.info.map(({ slug }) => ['/zh/' + slug, guide + '/info/' + slug]),
]

const config: NextConfig = {
  devIndicators: false,
  async redirects() {
    return chineseLinks.map(([source, destination]) => ({ source, destination, permanent: true }))
  },
  images: {
    // 匹配手机小图、双栏插图与首页主图，避免下载过大的版本。
    imageSizes: [32, 48, 64, 96, 128, 160, 216, 256, 320, 384, 512, 576],
  },
  outputFileTracingExcludes: { '/*': ['./blog/drafts/**'] },
}
export default config
