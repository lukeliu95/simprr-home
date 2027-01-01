import { PostList } from '../post-list'
import Link from 'next/link'

export const metadata = { title: '博客' }

export default function Blog() {
  return (
    <div className="reading archive">
      <Link href="/" className="back">← 返回首页</Link>
      <h1>博客</h1>
      <PostList />
    </div>
  )
}
