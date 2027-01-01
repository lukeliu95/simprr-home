import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Markdown from 'react-markdown'
import { absolute, pageGraph, pageMetadata } from '@/lib/discovery'
import { gardenPath, guides, questions } from '@/lib/garden'
import { StructuredData } from '@/app/structured-data'

export const dynamicParams = false

export function generateStaticParams() {
  return guides.map(({ section, slug }) => ({ section, entry: slug }))
}

type Props = PageProps<'/projects/agrihelp/[section]/[entry]'>

async function article({ params }: Props) {
  const { section, entry } = await params
  const guide = guides.find(g => g.section === section && g.slug === entry) ?? notFound()
  const markdown = readFileSync(join(process.cwd(), 'garden', guide.section, guide.slug + '.md'), 'utf8')
  const [heading, description, ...rest] = markdown.trim().split(/\r?\n\r?\n/)
  if (heading !== '# ' + guide.title || !description || !rest.length) throw Error(guide.path)
  const info = { path: guide.path, title: guide.title + ' · 家庭种菜指南 · SImprr', description }
  return { guide, info, body: rest.join('\n\n') }
}

export async function generateMetadata(props: Props) {
  return pageMetadata((await article(props)).info)
}

export default async function Guide(props: Props) {
  const { guide, info, body } = await article(props)
  const related = questions.find(q => q.crop === guide.slug)
  return (
    <article className="reading">
      <StructuredData value={pageGraph(info, 'WebPage', {
        isPartOf: { '@id': absolute(gardenPath) + '#page' },
        about: { '@type': 'Thing', name: guide.title },
      })} />
      <Link className="back" href={gardenPath + '#' + guide.section}>← 家庭种菜指南</Link>
      <h1>{guide.title}</h1>
      <div className="prose">
        <p>{info.description}</p>
        <p><Link href={gardenPath + '#soil'}>算一算花盆要装多少土</Link></p>
        <Markdown skipHtml>{body}</Markdown>
        {related && <><h2>延伸阅读</h2><p><a href={related.path}>{related.title}</a></p></>}
        <p><Link href={gardenPath}>查看全部种菜方案和蔬菜</Link></p>
      </div>
    </article>
  )
}
