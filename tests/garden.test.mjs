import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import test from 'node:test'
import index from '../garden/index.json' with { type: 'json' }
import { projectHref, projects } from '../src/lib/projects.ts'
import { litres } from '../src/lib/volume.ts'

test('首页进入家庭种菜指南，目录收录全部公开文章', () => {
  const garden = projects.find(p => p.slug === 'agrihelp')
  assert.equal(projectHref(garden), '/projects/agrihelp')
  assert.equal(garden.action, '打开种菜指南')
  assert.equal(index.plans.length, 6)
  assert.equal(index.vegetables.length, 16)
  assert.equal(index.questions.length, 3)
  assert.equal(index.info.length, 4)
  for (const [section, entries] of Object.entries(index)) {
    const files = readdirSync('garden/' + section).filter(name => name.endsWith('.md'))
    assert.deepEqual(entries.map(e => e.slug + '.md').sort(), files.sort())
    for (const entry of entries) {
      assert.match(entry.slug, /^[a-z0-9-]+$/)
      const text = readFileSync('garden/' + section + '/' + entry.slug + '.md', 'utf8')
      assert.equal(text.split('\n')[0], '# ' + entry.title)
      assert.doesNotMatch(text, /(?:\]\(|simprr\.com)\/(?:zh|en|ja|fr|es|de|ar|ko)\b/)
      if (section === 'questions') {
        assert.ok(index.vegetables.some(v => v.slug === entry.crop))
        assert.ok(entry.credit && Date.parse(entry.published))
        assert.match(text, /## 资料来源/)
        assert.match(text, /## 先确认适用条件/)
        continue
      }
      if (section === 'info') continue
      assert.ok(entry.tags.length && entry.light && entry.sun)
      const sections = section === 'plans'
        ? ['准备清单', '分阶段种植', '日常照料', '容易出错的地方']
        : ['种植条件', '配土和养护', '从种下到采收', '常见问题']
      for (const heading of sections) assert.ok(text.includes('## ' + heading))
      const links = [...text.matchAll(/\]\(\/projects\/agrihelp\/(plans|vegetables)\/([a-z0-9-]+)\)/g)]
      assert.ok(links.length)
      for (const [, group, slug] of links) {
        assert.notEqual(group, section)
        assert.ok(index[group].some(item => item.slug === slug), slug)
        const related = readFileSync('garden/' + group + '/' + slug + '.md', 'utf8')
        assert.ok(related.includes('/projects/agrihelp/' + section + '/' + entry.slug + ')'))
      }
    }
  }
})

test('长方形和圆形花盆可用厘米或英寸计算土量', () => {
  assert.equal(litres(false, 'cm', 50, 20, 18), 18)
  assert.equal(litres(true, 'cm', 0, 30, 20).toFixed(2), '14.14')
  assert.equal(litres(true, 'inch', 0, 10, 10).toFixed(2), '12.87')
  assert.equal(litres(false, 'inch', 10, 10, 10).toFixed(2), '16.39')
  for (const invalid of [0, -5, NaN, Infinity, 100001]) {
    assert.equal(litres(true, 'cm', 0, invalid, 10), null)
    assert.equal(litres(false, 'cm', invalid, 10, 10), null)
  }
})

test('中文问答保留插图、署名和参考来源', () => {
  const figures = new Set()
  let citations = 0
  for (const entry of index.questions) {
    const body = readFileSync('garden/questions/' + entry.slug + '.md', 'utf8')
    const media = [...body.matchAll(/!\[([^\]]+)\]\((\/garden\/questions\/[a-z-]+\.webp)\)/g)]
    assert.equal(media.length, (body.match(/图片署名/g) || []).length)
    for (const [, alt, src] of media) {
      assert.ok(alt)
      assert.equal(readFileSync('public' + src).toString('ascii', 8, 12), 'WEBP')
      figures.add(src)
    }
    citations += [...body.split('## 资料来源')[1].matchAll(/^[-] .*\]\(https:\/\//gm)].length
  }
  assert.equal(figures.size, 4)
  assert.equal(citations, 11)
})

test('种植方案、蔬菜和种植问答均有独立、透明的插图和中文说明', () => {
  const images = new Set()
  const labels = new Set()
  for (const group of ['plans', 'vegetables', 'questions']) {
    for (const { slug, illustration } of index[group]) {
      assert.match(illustration, /\p{Script=Han}/u, slug)
      assert.ok(!labels.has(illustration), slug)
      labels.add(illustration)
      const data = readFileSync('public/garden/' + group + '/' + slug + '.webp')
      assert.equal(data.toString('ascii', 8, 16), 'WEBPVP8X', slug)
      assert.ok(data[20] & 0x10, slug + ' 应有透明通道')
      assert.equal(data.readUIntLE(24, 3), data.readUIntLE(27, 3), slug + ' 应为正方形')
      const digest = createHash('sha256').update(data).digest('hex')
      assert.ok(!images.has(digest), slug + ' 与其他插图重复')
      images.add(digest)
    }
  }
  assert.equal(images.size, 25)
})
