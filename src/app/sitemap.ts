import type { MetadataRoute } from 'next'
import { gardenPages } from '@/lib/garden'
import { posts } from '@/lib/posts.mjs'
import { projects } from '@/lib/projects'

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.SITE_URL
  if (!origin) return []
  const entries = posts()
  return [
    '/', ...(entries.length ? ['/blog'] : []),
    ...projects.map(({ slug }) => `/projects/${slug}`),
    ...gardenPages.map(guide => guide.path),
    ...entries.map(({ slug }) => `/blog/${slug}`),
  ].map(path => ({ url: new URL(path, origin).href }))
}
