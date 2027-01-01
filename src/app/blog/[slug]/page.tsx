import { notFound } from 'next/navigation'
import Link from 'next/link'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { posts } from '@/lib/posts.mjs'

export const dynamicParams = false

export function generateStaticParams() {
  return posts().map(({ slug }) => ({ slug }))
}

async function getPost({ params }: PageProps<'/blog/[slug]'>) {
  const { slug } = await params
  return posts().find(post => post.slug === slug) ?? notFound()
}

export async function generateMetadata(props: PageProps<'/blog/[slug]'>) {
  const { title } = await getPost(props)
  return { title }
}

export default async function Article(props: PageProps<'/blog/[slug]'>) {
  const { date, title, body } = await getPost(props)
  return (
    <article className="reading">
      <Link className="back" href="/blog">← 全部文章</Link>
      <h1>{title}</h1>
      <div className="byline"><i>Luke</i><time dateTime={date}>{date.replaceAll('-', '.')}</time></div>
      <div className="prose">
        <Markdown skipHtml remarkPlugins={[remarkGfm]}>{body}</Markdown>
      </div>
    </article>
  )
}
