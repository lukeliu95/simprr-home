import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { excerpt } from '../src/lib/excerpt.mjs'
import { absolute, jsonLd, pageGraph, pageMetadata, projectList } from '../src/lib/discovery.ts'
import { projects, catalog } from '../src/lib/projects.ts'

test('每件作品都有唯一、稳定的英文片段地址', () => {
  const entries = [...projects, ...catalog.flatMap(group => group.items)]
  const urls = projectList(entries.map(item => ({ ...item, url: 'https://example.com/' })))
  assert.equal(new Set(entries.map(item => item.slug)).size, entries.length)
  assert.equal(urls.numberOfItems, entries.length)
  entries.forEach((item, i) => {
    assert.match(item.slug, /^[a-z0-9-]+$/)
    const ref = urls.itemListElement[i]
    assert.equal(new URL(ref.url).hash, '#work-' + item.slug)
    assert.equal(ref.position, i + 1)
    assert.equal(ref.item.description, item.summary)
    assert.equal(ref.item.image, absolute(item.cover))
  })
})

test('分享图存在，规范网址、摘要和文章标题与结构化数据相符', () => {
  const info = { title: '测试文稿', path: '/blog/first', date: '2027-01-01', description: '一段说明' }
  const meta = pageMetadata(info)
  const graph = pageGraph(info, 'BlogPosting')['@graph']
  const doc = graph.at(-1)
  const author = graph.find(item => item['@type'] === 'Person')
  assert.equal(author.url, 'https://x.com/LukeLiu95')
  assert.deepEqual(meta.openGraph.authors, [author.url])
  assert.equal(meta.alternates.canonical, absolute(info.path))
  assert.equal(meta.openGraph.url, doc.url)
  assert.equal(meta.openGraph.description, doc.description)
  assert.equal(meta.openGraph.title, doc.name)
  assert.equal(meta.openGraph.publishedTime, doc.datePublished)
  assert.equal(meta.twitter.images[0].url, absolute('/share.png'))
  const png = readFileSync(new URL('../public/share.png', import.meta.url))
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630])
  assert.equal(pageMetadata({ ...info, empty: true }).robots.index, false)
  assert.equal(meta.robots, undefined)
})

test('文章摘要取首段正文，去掉图片、链接网址、标题、代码块和 HTML 标签', () => {
  assert.equal(excerpt('## 小标题\n\n![照片](cover.jpg)\n\n```\n代码\n```\n\n**这** 是 [正文](https://example.com)。\n\n第二段'), '这 是 正文。')
  assert.equal(excerpt('<!-- 注释 -->\n\n# 标题'), '')
  assert.equal(Array.from(excerpt('春'.repeat(200))).length, 120)
})

test('JSON-LD 中的文章文本不能提前结束脚本', () => {
  const input = { headline: '标题</script><p>正文</p>' }
  assert(!jsonLd(input).includes('<'))
  assert.deepEqual(JSON.parse(jsonLd(input)), input)
})
