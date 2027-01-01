import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const filePattern = /^(\d{4}-\d{2}-\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/

/** @param {string} name @param {string} markdown */
export function parsePost(name, markdown) {
  const match = filePattern.exec(name)
  if (!match) throw Error(`文件名应为 YYYY-MM-DD-英文短名.md，收到 ${name}`)
  const [, date, slug] = match
  const instant = new Date(date)
  if (!Number.isFinite(+instant) || instant.toISOString().slice(0, 10) !== date) {
    throw Error(`日期无效，检查 ${name}`)
  }
  const [heading, ...lines] = markdown.trim().split(/\r?\n/)
  const title = heading.match(/^#\s+(.+)/)?.[1].trim()
  const body = lines.join('\n').trim()
  if (!title || !body) throw Error(`${name} 第一行要写「# 标题」，下方要有正文`)
  return { date, slug, title, body }
}

export function posts(directory = join(process.cwd(), 'blog', 'published')) {
  const slugs = new Set()
  return readdirSync(directory, { withFileTypes: true })
    .filter((file) => file.isFile() && !file.name.startsWith('.') && file.name.endsWith('.md'))
    .map(({ name }) => {
      const post = parsePost(name, readFileSync(join(directory, name), 'utf8'))
      if (slugs.has(post.slug)) throw Error(`文章短名重复，请修改 ${name}`)
      slugs.add(post.slug)
      return post
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))
}
