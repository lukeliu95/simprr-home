import assert from 'node:assert/strict'
import test from 'node:test'
import { onPageReady } from '../src/lib/page-ready.ts'

const url = 'https://example.org/blog/demo'

function page(t) {
  const changes = new Set()
  const doc = {
    title: '', href: '', slug: '', body: {}, end: {},
    head: { querySelector: () => doc.href ? { href: doc.href } : null },
    querySelector: selector => selector === `article[data-article="${doc.slug}"] .prose > :last-child` ? doc.end : null,
  }
  globalThis.document = doc
  globalThis.MutationObserver = class {
    constructor(check) { this.check = check }
    observe() { changes.add(this.check) }
    disconnect() { changes.delete(this.check) }
  }
  t.after(() => { delete globalThis.document; delete globalThis.MutationObserver })
  return { doc, changes, update(fields) {
    Object.assign(doc, fields)
    for (const check of changes) check()
  } }
}

test('快速导航时正文先到，等规范网址和标题补齐，只启动一次统计', t => {
  const { doc, changes, update } = page(t)
  const seen = []
  update({ slug: 'demo', href: 'https://example.org/' })
  onPageReady(url, 'demo', end => seen.push(end))
  update({ href: '' })
  update({ href: url })
  assert.equal(seen.length, 0)
  update({ title: '文章' })
  update({ title: '文章 · Luke' })
  assert.deepEqual(seen, [doc.end])
  assert.equal(changes.size, 0)
})

test('只观察当前文章的文末，跳过旧正文', t => {
  const { doc, update } = page(t)
  update({ href: url, title: '文章', slug: 'other' })
  const seen = []
  onPageReady(url, 'demo', end => seen.push(end))
  assert.deepEqual(seen, [])
  update({ slug: 'demo' })
  assert.deepEqual(seen, [doc.end])
})

test('导航离开或撤回同意后，迟到的网址不能触发统计', t => {
  const { changes, update } = page(t)
  update({ slug: 'demo', title: '文章' })
  const cancel = onPageReady(url, 'demo', () => assert.fail('已取消'))
  update({ href: 'https://example.org/blog/other' })
  cancel()
  update({ href: url })
  assert.equal(changes.size, 0)
})

test('直接打开已有规范网址的非文章页立即就绪', t => {
  const { changes, update } = page(t)
  update({ href: 'https://example.org/', title: '首页' })
  const seen = []
  onPageReady('https://example.org/', undefined, end => seen.push(end))
  assert.deepEqual(seen, [null])
  assert.equal(changes.size, 0)
})
