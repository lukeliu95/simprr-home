import type { NextConfig } from 'next'

const config: NextConfig = {
  devIndicators: false,
  outputFileTracingExcludes: { '/*': ['./blog/drafts/**'] },
}
export default config
