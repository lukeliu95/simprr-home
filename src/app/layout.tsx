import type { Metadata } from 'next'
import Link from 'next/link'
import { GeistSans } from 'geist/font/sans'
import { Arrow } from './graphics'
import './site.css'

export const metadata: Metadata = {
  title: { default: 'Luke Liu · Simprr', template: '%s · Simprr' },
  description: 'Luke Liu 的个人项目和博客。',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className={GeistSans.variable}>
      <body>
        <a className="skip" href="#main">跳到正文</a>
        <header className="masthead">
          <Link href="/" className="brand" aria-label="Simprr 首页">
            <svg width="30" height="30" viewBox="0 0 36 36" aria-hidden="true">
              <path fill="var(--red)" d="M4 9 24 2l8 5L12 14zm0 10 20-7 8 5-20 7zm0 10 20-7 8 5-20 7z"/>
            </svg>
            Simprr
          </Link>
          <nav aria-label="主导航">
            <Link href="/#projects">项目</Link>
            <Link href="/blog">博客</Link>
            <a href="https://github.com/lukeliu95">GitHub <Arrow diagonal /></a>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer>
          <span>© Luke Liu</span>
          <a href="https://github.com/lukeliu95/simprr-home">主页源码 <Arrow diagonal /></a>
        </footer>
      </body>
    </html>
  )
}
