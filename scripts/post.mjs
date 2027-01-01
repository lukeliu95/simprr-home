import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { parsePost, posts } from '../src/lib/posts.mjs'

const [, , action, slug] = process.argv
if (!['new', 'ready'].includes(action) || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug ?? '')) {
  console.error('用法：pnpm post new my-post 或 pnpm post ready my-post')
  process.exit(1)
}

const draft = `blog/drafts/${slug}.md`
try {
  if (posts().some(post => post.slug === slug)) {
    throw Error('同名文章已经定稿，请直接编辑 blog/published 中的原文。')
  }
  if (action === 'new') {
    mkdirSync('blog/drafts', { recursive: true })
    writeFileSync(draft, '# \n\n', { flag: 'wx' })
    console.log(`已创建 ${draft}，第一行写标题，空一行后写正文。`)
  } else {
    const date = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo' }).format(new Date())
    const name = `${date}-${slug}.md`
    const markdown = readFileSync(draft, 'utf8')
    parsePost(name, markdown)
    writeFileSync(`blog/published/${name}`, markdown, { flag: 'wx' })
    console.log(`定稿已保存到 blog/published/${name}。草稿已保留。尚未提交或上线。`)
  }
} catch (err) {
  console.error(err.code === 'EEXIST' ? '文件已存在，未覆盖。' : err.message)
  process.exitCode = 1
}
