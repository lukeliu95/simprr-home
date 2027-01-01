import type { Metadata } from 'next'

export const siteOrigin = new URL(process.env.SITE_URL || 'https://simprr.com').origin
export const authorUrl = 'https://x.com/LukeLiu95'
export const absolute = (path: string) => new URL(path, siteOrigin).href

const author = { '@id': absolute('/#luke') }
const site = { '@id': absolute('/#website') }
const shareImage = {
  url: absolute('/share.png'), width: 1200, height: 630,
  alt: 'SImprr · Luke 的个人项目与博客',
}

type PageInfo = {
  path: string
  title: string
  description: string
  image?: { url: string; alt: string }
  date?: string
  empty?: boolean
}

export function pageMetadata({ path, title, description, date, empty, image = shareImage }: PageInfo): Metadata {
  const url = absolute(path)
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: empty ? { index: false, follow: true } : undefined,
    openGraph: {
      siteName: 'SImprr', locale: 'zh_CN', title, description, url,
      images: [image],
      ...(date ? { type: 'article', authors: [authorUrl], publishedTime: date } : { type: 'website' }),
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

type Entry = {
  slug: string
  name: string
  summary: string
  cover: string
  url: string
  code?: string
}

export function projectList(entries: Entry[]) {
  return {
    '@type': 'ItemList',
    name: 'Luke 的项目',
    numberOfItems: entries.length,
    itemListElement: entries.map((entry, index) => ({
      '@type': 'ListItem', position: index + 1,
      url: absolute('/#work-' + entry.slug),
      item: {
        '@type': 'CreativeWork', '@id': absolute('/#work-' + entry.slug), name: entry.name, creator: author,
        url: entry.url, image: absolute(entry.cover), description: entry.summary,
        sameAs: entry.code,
      },
    })),
  }
}

export function pageGraph(info: PageInfo, type: 'CollectionPage' | 'WebPage' | 'Blog' | 'BlogPosting',
  fields: Record<string, unknown> = {}) {
  const url = absolute(info.path)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { ...author, '@type': 'Person', name: 'Luke', url: authorUrl },
      { ...site, '@type': 'WebSite', name: 'SImprr', url: absolute('/'), author, inLanguage: 'zh-CN' },
      {
        '@type': type, '@id': url + '#page', url, name: info.title, description: info.description,
        inLanguage: 'zh-CN', isPartOf: site, author,
        image: info.image?.url ?? shareImage.url, datePublished: info.date, ...fields,
      },
    ],
  }
}

export function jsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}
