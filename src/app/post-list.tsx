import Link from 'next/link'
import { posts } from '@/lib/posts.mjs'
import { Arrow } from './graphics'

export function PostList({ limit }: { limit?: number }) {
  const entries = posts().slice(0, limit)
  if (!entries.length) {
    return <p className="empty">还没有发表文章。</p>
  }
  return (
    <ul className="post-list">
      {entries.map(({ date, slug, title }) => (
        <li key={slug}>
          <Link href={`/blog/${slug}`}>
            <time dateTime={date}>{date.replaceAll('-', '.')}</time>
            <span>{title}</span>
            <Arrow />
          </Link>
        </li>
      ))}
    </ul>
  )
}
