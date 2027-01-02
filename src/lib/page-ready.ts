// 站内切页时，地址、页面标题和正文可能分几次更新。只接收本次导航的内容。
export function onPageReady(url: string, slug: string | undefined, ready: (end: Element | null) => void) {
  let observer: MutationObserver | undefined
  function check() {
    if (document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href !== url || !document.title) return false
    const end = slug ? document.querySelector(`article[data-article="${slug}"] .prose > :last-child`) : null
    if (slug && !end) return false
    observer?.disconnect()
    ready(end)
    return true
  }

  if (!check()) {
    observer = new MutationObserver(check)
    observer.observe(document.head, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['href', 'rel'] })
    if (slug) observer.observe(document.body, { childList: true, subtree: true })
  }
  return () => observer?.disconnect()
}
