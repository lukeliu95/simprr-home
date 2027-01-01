import { fromMarkdown } from 'mdast-util-from-markdown'
import { toString } from 'mdast-util-to-string'

/** @param {string} body */
export function excerpt(body) {
  for (const block of fromMarkdown(body).children) {
    if (block.type !== 'paragraph' && block.type !== 'blockquote') continue
    const text = toString(block, { includeHtml: false, includeImageAlt: false }).replace(/\s+/g, ' ').trim()
    if (text) {
      const chars = Array.from(text)
      return chars.length > 120 ? chars.slice(0, 119).join('') + '…' : text
    }
  }
  return ''
}
