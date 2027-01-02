import { notFound } from 'next/navigation'
import Link from 'next/link'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { posts } from '@/lib/posts.mjs'
import { articleDetails } from '@/lib/excerpt.mjs'
import { absolute, pageGraph, pageMetadata } from '@/lib/discovery'
import { StructuredData } from '../../structured-data'

export const dynamicParams = false

export function generateStaticParams() {
  return posts().map(({ slug }) => ({ slug }))
}

async function getPost({ params }: PageProps<'/blog/[slug]'>) {
  const { slug } = await params
  const post = posts().find(post => post.slug === slug) ?? notFound()
  const { description, cover } = articleDetails(post.body)
  const info = {
    path: '/blog/' + slug, title: post.title + ' · Luke · SImprr', date: post.date,
    description: description || post.title + ' · Luke 的博客',
    image: cover && { url: absolute(cover.url), alt: cover.alt },
  }
  return { ...post, info }
}

export async function generateMetadata(props: PageProps<'/blog/[slug]'>) {
  return pageMetadata((await getPost(props)).info)
}

export default async function Article(props: PageProps<'/blog/[slug]'>) {
  const { date, title, body, info, slug } = await getPost(props)
  return (
    <article className="reading" data-article={slug}>
      <StructuredData value={pageGraph(info, 'BlogPosting', {
        headline: title, mainEntityOfPage: absolute(info.path),
        isPartOf: { '@id': absolute('/blog#page'), '@type': 'Blog', url: absolute('/blog') },
      })} />
      <Link className="back" href="/blog">← 全部文章</Link>
      <h1>{title}</h1>
      <div className="byline"><i>Luke</i><time dateTime={date}>{date.replaceAll('-', '.')}</time></div>
      <div className="prose">
        <Markdown skipHtml remarkPlugins={[remarkGfm]} components={{
          a: ({ href, title, children }) => href?.startsWith('/blog/')
            ? <Link href={href} title={title}>{children}</Link>
            : <a href={href} title={title}>{children}</a>,
        }}>{body}</Markdown>
      </div>
    </article>
  )
}
