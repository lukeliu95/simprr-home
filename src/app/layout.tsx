import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { GeistSans } from 'geist/font/sans'
import { Arrow, Ornament } from './graphics'
import './site.css'

export const metadata: Metadata = {
  title: { default: 'SImprr', template: '%s · SImprr' },
  applicationName: 'SImprr',
  authors: [{ name: 'Luke' }],
  description: 'SImprr 收录 Luke 做的项目和写的文章。',
  openGraph: { siteName: 'SImprr', locale: 'zh_CN' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className={GeistSans.variable}>
      <body>
        <a className="skip" href="#main">跳到正文</a>
        <header className="masthead">
          <Link href="/" className="brand" aria-label="SImprr 首页">
            <Image src="/simprr.svg" alt="SImprr" width={615} height={188} preload />
          </Link>
          <nav aria-label="主导航">
            <Link href="/#projects">项目</Link>
            <Link href="/blog">博客</Link>
          </nav>
          <a href="https://github.com/lukeliu95" className="author" aria-label="作者 Luke 的 GitHub">
            作者 <i>Luke</i> <Arrow diagonal />
          </a>
        </header>
        <main id="main">{children}</main>
        <footer>
          <span>© SImprr</span>
          <Ornament />
          <a href="https://github.com/lukeliu95/simprr-home">主页源码 <Arrow diagonal /></a>
        </footer>
      </body>
    </html>
  )
}
