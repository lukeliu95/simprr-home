'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import { onPageReady } from '@/lib/page-ready'

const storageKey = 'simprr.home.analytics.v1'
const ttl = 180 * 86400 * 1000
type Choice = 'allow' | 'deny' | 'ask'
let currentId = ''
let previous = ''
let loaded = false
let enabled = false
let sessionChoice: Choice = 'ask'

function readChoice(): Choice {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || 'null')
    if (saved?.until > Date.now() && (saved.choice === 'allow' || saved.choice === 'deny')) {
      return saved.choice
    }
  } catch { /* 存储不可用时只保留本页选择。 */ }
  return sessionChoice
}

function watchChoice(update: () => void) {
  window.addEventListener('storage', update)
  window.addEventListener('simprr-consent', update)
  return () => {
    window.removeEventListener('storage', update)
    window.removeEventListener('simprr-consent', update)
  }
}

function saveChoice(choice: Choice) {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ choice, until: Date.now() + ttl }))
  } catch { sessionChoice = choice }
  window.dispatchEvent(new Event('simprr-consent'))
}

// Google 标签要求队列中的每一项为 arguments 对象。
function tag(...args: unknown[]) {
  const host = window as Window & { dataLayer?: unknown[] }
  host.dataLayer ??= []
  // eslint-disable-next-line prefer-rest-params
  if (args.length) host.dataLayer.push(arguments)
}

function stop(id: string) {
  enabled = false
  previous = ''
  Reflect.set(window, 'ga-disable-' + id, true)
  if (!loaded) return
  tag('consent', 'update', { analytics_storage: 'denied' })
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim()
    if (!name.startsWith('simprr_home_')) continue
    document.cookie = name + '=; Path=/; Max-Age=0; Secure; SameSite=Lax'
    document.cookie = name + '=; Path=/; Domain=' + location.hostname + '; Max-Age=0; Secure; SameSite=Lax'
  }
}

function start(id: string, url: string) {
  currentId = id
  enabled = true
  Reflect.set(window, 'ga-disable-' + id, false)
  if (loaded) {
    tag('consent', 'update', { analytics_storage: 'granted' })
    return
  }
  loaded = true
  tag('consent', 'default', {
    analytics_storage: 'granted', ad_storage: 'denied',
    ad_user_data: 'denied', ad_personalization: 'denied',
  })
  tag('js', new Date())
  tag('config', id, {
    send_page_view: false, page_location: url, page_referrer: referrer(),
    cookie_prefix: 'simprr_home', cookie_domain: location.hostname,
    cookie_expires: 15552000, cookie_update: false,
    allow_google_signals: false, allow_ad_personalization_signals: false,
  })
  const script = document.createElement('script')
  script.async = true
  script.referrerPolicy = 'no-referrer'
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id
  document.head.appendChild(script)
}

function referrer() {
  if (previous) return previous
  try { return new URL(document.referrer).origin } catch { return '' }
}

function record(name: string, fields: Record<string, string>) {
  if (!enabled || readChoice() !== 'allow' || !previous) return
  tag('event', name, {
    send_to: currentId, content_group: 'portfolio', page_location: previous, ...fields,
  })
}

export function recordFilter(category: string) {
  record('project_filter', { project_category: category })
}

function articleId(path: string) {
  return /^\/blog\/([a-z0-9-]+)$/.exec(path)?.[1]
}

function linkClick(event: MouseEvent) {
  const anchor = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null
  if (anchor?.origin === location.origin) {
    const slug = articleId(anchor.pathname)
    if (slug) record('article_click', { article_id: slug })
  }
  if (!anchor?.dataset.project || !anchor.dataset.destination) return
  record('project_click', { project_id: anchor.dataset.project, destination_type: anchor.dataset.destination })
}

export function Analytics({ id, origin }: { id: string; origin: string }) {
  const path = usePathname()
  const [editing, setEditing] = useState(false)
  const choice = useSyncExternalStore(watchChoice, () => location.origin === origin ? readChoice() : null, () => null)

  useEffect(() => {
    if (!choice) return
    if (choice !== 'allow') {
      stop(id)
      return
    }
    const url = origin + path
    const slug = articleId(path)
    const from = referrer()
    if (previous !== url) previous = ''
    let observer: IntersectionObserver | undefined
    const cancel = onPageReady(url, slug, end => {
      if (location.origin + location.pathname !== url || readChoice() !== 'allow') return
      if (!enabled) start(id, url)
      if (previous !== url) {
        previous = url
        record('page_view', { page_title: document.title, page_referrer: from, ...(slug && { article_id: slug }) })
      }
      document.addEventListener('click', linkClick, true)
      // 只记录最后一段进入视口，无法据此判断读者是否读完。
      if (slug && end && 'IntersectionObserver' in window) {
        observer = new IntersectionObserver(entries => {
          if (previous !== url || !entries.some(entry => entry.isIntersecting)) return
          observer?.disconnect()
          record('article_end', { article_id: slug })
        })
        observer.observe(end)
      }
    })
    return () => {
      cancel()
      observer?.disconnect()
      document.removeEventListener('click', linkClick, true)
    }
  }, [choice, id, origin, path])

  if (!choice) return null
  function choose(value: Choice) {
    saveChoice(value)
    setEditing(false)
  }
  const open = choice === 'ask' || editing
  return (
    <>
      <button className="preferences" type="button" aria-expanded={open}
        onClick={() => choice === 'ask' ? document.querySelector<HTMLElement>('.consent summary')?.focus() : setEditing(!editing)}>统计设置</button>
      {open && (
        <aside className="consent" aria-label="访问统计设置">
          <div>
            <p>允许 Google Analytics 统计访问和点击吗？</p>
            <details>
              <summary>数据说明</summary>
              <p>同意后，Google 会通过 Cookie 统计浏览的页面、来源网站、文章点击、是否滑到文末、项目点击和分类筛选。无需登录，不用于广告。选择保留 180 天，可在页脚撤回。<a href="https://policies.google.com/privacy?hl=zh-CN">Google 隐私政策</a></p>
            </details>
          </div>
          <div className="choices">
            <button type="button" onClick={() => choose('deny')}>{choice === 'allow' ? '撤回同意' : '拒绝'}</button>
            <button type="button" onClick={() => choose('allow')}>允许</button>
          </div>
        </aside>
      )}
    </>
  )
}
