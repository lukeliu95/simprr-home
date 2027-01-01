import type { MetadataRoute } from 'next'
import { posts } from '@/lib/posts.mjs'
import { projects } from '@/lib/projects'

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.SITE_URL
  if (!origin) return []
  return [
    '/', '/blog',
    ...projects.map(({ slug }) => `/projects/${slug}`),
    ...posts().map(({ slug }) => `/blog/${slug}`),
  ].map(path => ({ url: new URL(path, origin).href }))
}
