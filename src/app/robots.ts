import type { MetadataRoute } from 'next'
import { absolute } from '@/lib/discovery'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', disallow: ['/admin', '/ops', '/api'] },
    sitemap: absolute('/sitemap.xml'),
  }
}
