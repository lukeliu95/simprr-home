import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="reading">
      <h1>找不到这一页</h1>
      <Link className="back" href="/">← 返回首页</Link>
    </div>
  )
}
