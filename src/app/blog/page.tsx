import { PostList } from '../post-list'
import Link from 'next/link'
import { posts } from '@/lib/posts.mjs'
import { absolute, pageGraph, pageMetadata } from '@/lib/discovery'
import { StructuredData } from '../structured-data'

function blogInfo(empty: boolean) {
  return {
    path: '/blog', title: 'Luke 的博客 · SImprr', empty,
    description: empty ? 'Luke 的个人博客。目前还没有发表文章，可以先浏览 SImprr 的个人项目和开源作品。'
      : 'Luke 的开发笔记。读 GBaseSam 系列，了解 Mac 桌面 Agent 如何减少模型调用、验证网页保存结果、换算截图坐标，以及区分用户指令和应用声音。',
  }
}

export function generateMetadata() {
  return pageMetadata(blogInfo(posts().length === 0))
}

export default function Blog() {
  const entries = posts()
  return (
    <div className="reading archive">
      <StructuredData value={pageGraph(blogInfo(!entries.length), 'Blog', {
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
