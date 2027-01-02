import { PostList } from '../post-list'
import Link from 'next/link'
import { posts } from '@/lib/posts.mjs'
import { absolute, pageGraph, pageMetadata } from '@/lib/discovery'
import { StructuredData } from '../structured-data'

function blogInfo(latestTitle?: string) {
  const empty = !latestTitle
  return {
    path: '/blog', title: 'Luke 的博客 · SImprr', empty,
    description: empty ? 'Luke 的个人博客。目前还没有发表文章，可以先浏览 SImprr 的个人项目和开源作品。'
      : `Luke 的个人博客。最新文章《${latestTitle}》`,
  }
}

export function generateMetadata() {
  return pageMetadata(blogInfo(posts()[0]?.title))
}

export default function Blog() {
  const entries = posts()
  return (
    <div className="reading archive">
      <StructuredData value={pageGraph(blogInfo(entries[0]?.title), 'Blog', {
        blogPost: entries.map(({ slug, title, date }) => ({
          '@type': 'BlogPosting', '@id': absolute('/blog/' + slug + '#page'), headline: title, url: absolute('/blog/' + slug), datePublished: date,
        })),
      })} />
      <Link href="/" className="back">← 返回首页</Link>
      <h1>博客</h1>
      <PostList />
    </div>
  )
}
