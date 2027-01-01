import type { NextConfig } from 'next'

const config: NextConfig = {
  devIndicators: false,
  images: {
    // 匹配手机小图、双栏插图与首页主图，避免下载过大的版本。
    imageSizes: [32, 48, 64, 96, 128, 160, 216, 256, 320, 384, 512, 576],
  },
  outputFileTracingExcludes: { '/*': ['./blog/drafts/**'] },
}
export default config
