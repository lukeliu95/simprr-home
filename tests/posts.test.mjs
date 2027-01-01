import assert from 'node:assert/strict'
import test from 'node:test'
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { spawnSync } from 'node:child_process'
import { parsePost, posts } from '../src/lib/posts.mjs'

const article = '# 第一次种菜\r\n\r\n## 阳台\r\n\r\n日照记录。'
const makeDir = () => {
  const base = mkdtempSync(join(process.env.TEST_TMPDIR || tmpdir(), 'simprr-'))
  const published = join(base, 'blog/published')
  mkdirSync(published, { recursive: true })
  return { base, published }
}

test('保留中文和 Markdown，兼容 Windows 换行', () => {
  assert.deepEqual(parsePost('2026-12-31-green.md', article), {
    title: '第一次种菜', slug: 'green', date: '2026-12-31', body: '## 阳台\n\n日照记录。',
  })
})

test('拒绝无效日期、短名、空标题和空正文', () => {
  for (const name of ['2026-02-29-x.md', '2026-13-30-x.md', '2026-01-01-a/b.md', 'x.md']) {
    assert.throws(() => parsePost(name, article))
  }
  for (const body of ['# 只有标题', '正文', '#  \n\n正文']) {
    assert.throws(() => parsePost('2026-01-01-x.md', body))
  }
})

test('按日期倒序，同日顺序固定，重名时停止', () => {
  const { published } = makeDir()
  for (const name of ['2026-04-01-a', '2026-05-01-b', '2026-05-01-c', '2027-01-01-d']) {
    writeFileSync(join(published, name+'.md'), article)
  }
  assert.deepEqual(posts(published).map(post => post.slug), ['d', 'b', 'c', 'a'])
  writeFileSync(join(published,'2027-02-01-b.md'), article)
  assert.throws(() => posts(published), /重复/)
})

test('草稿不进入列表，定稿保留原件，不覆盖同名文件', () => {
  const { base, published } = makeDir()
  const run = (action, slug = 'new-post') => spawnSync(process.execPath,
    [join(process.cwd(), 'scripts/post.mjs'), action, slug], { cwd: base }).status
  assert.equal(run('new', '../bad'), 1)
  assert.equal(run('new'), 0)
  assert.equal(run('ready'), 1)
  const draft = join(base, 'blog/drafts/new-post.md')
  writeFileSync(draft, article)
  assert.equal(run('new'), 1)
  assert.deepEqual(posts(published), [])
  assert.equal(run('ready'), 0)
  assert.equal(run('ready'), 1)
  assert.equal(posts(published)[0].slug, 'new-post')
  assert.equal(readFileSync(draft, 'utf8'), article)
})
