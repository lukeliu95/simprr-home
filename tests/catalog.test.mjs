import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { catalog, projects, repoUrl } from '../src/lib/projects.ts'

const works = catalog.flatMap(group => group.items)

test('目录分组有内容，作品只列一次', () => {
  const categories = catalog.map(group => group.category)
  assert(!categories.includes('全部'))
  assert.equal(new Set(categories).size, categories.length)
  for (const group of catalog) {
    assert(group.category.trim() && group.items.length)
  }
  const names = [...projects, ...works].map(work => work.name.trim().toLowerCase())
  assert.equal(names.length, new Set(names).size)
})

test('作品有标题、说明和有效的外部入口', () => {
  const links = new Set()
  for (const work of works) {
    assert(work.name.trim() && work.summary.trim())
    assert(work.site || work.repo, work.name)
    if (work.repo) assert.match(work.repo, /^[a-z0-9_.-]+$/i)
    for (const url of [work.site, work.repo && repoUrl(work.repo)].filter(Boolean)) {
      const link = new URL(url)
      assert.equal(link.protocol, 'https:')
      assert.equal(link.username + link.password, '')
      assert(!links.has(link.href), link.href)
      links.add(link.href)
    }
  }
})

test('每个项目有自己的简介、插图和图像说明', async () => {
  const images = new Set()
  const entries = [...projects, ...works]
  for (const item of entries) {
    assert(item.summary.trim() && item.illustration.trim(), item.name)
    assert.match(item.cover, /^\/(?:works\/)?[a-z0-9-]+\.webp$/)
    const bytes = await readFile(new URL('../public' + item.cover, import.meta.url))
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', item.name)
    images.add(createHash('sha256').update(bytes).digest('hex'))
  }
  assert.equal(images.size, entries.length)
})
