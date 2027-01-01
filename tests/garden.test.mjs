import assert from 'node:assert/strict'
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
  for (const [section, entries] of Object.entries(index)) {
    const files = readdirSync('garden/' + section).filter(name => name.endsWith('.md'))
    assert.deepEqual(entries.map(e => e.slug + '.md').sort(), files.sort())
    for (const entry of entries) {
      assert.match(entry.slug, /^[a-z0-9-]+$/)
      assert.ok(entry.tags.length && entry.light && entry.sun)
      const text = readFileSync('garden/' + section + '/' + entry.slug + '.md', 'utf8')
      assert.equal(text.split('\n')[0], '# ' + entry.title)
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
