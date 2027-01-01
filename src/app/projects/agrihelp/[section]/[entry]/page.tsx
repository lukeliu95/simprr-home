import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Markdown from 'react-markdown'
import { absolute, pageGraph, pageMetadata } from '@/lib/discovery'
import { gardenPages, gardenPath, questions, vegetables } from '@/lib/garden'
import { GuideText } from '@/app/garden/guide-text'
import { StructuredData } from '@/app/structured-data'
import '@/app/garden/garden.css'

export const dynamicParams = false

export function generateStaticParams() {
  return gardenPages.map(({ section, slug }) => ({ section, entry: slug }))
}

type Props = PageProps<'/projects/agrihelp/[section]/[entry]'>

async function article({ params }: Props) {
  const { section, entry } = await params
  const guide = gardenPages.find(g => g.section === section && g.slug === entry) ?? notFound()
  const markdown = readFileSync(join(process.cwd(), 'garden', guide.section, guide.slug + '.md'), 'utf8')
  const [heading, description, ...rest] = markdown.trim().split(/\r?\n\r?\n/)
  if (heading !== '# ' + guide.title || !description || !rest.length) throw Error(guide.path)
  const image = 'cover' in guide ? { url: absolute(guide.cover), alt: guide.illustration } : undefined
  const info = { path: guide.path, title: guide.title + ' · 家庭种菜指南 · SImprr', description, image }
  const question = guide.section === 'questions' ? guide : undefined
  return { guide, info, question, body: rest.join('\n\n') }
}

export async function generateMetadata(props: Props) {
  const { info, question } = await article(props)
  const metadata = pageMetadata(info)
  return question ? { ...metadata, authors: [{ name: question.credit }] } : metadata
}

export default async function Guide(props: Props) {
  const { guide, info, body, question } = await article(props)
  const related = question
    ? vegetables.find(v => v.slug === question.crop)
    : questions.find(q => q.crop === guide.slug)
  const credit = question && { '@type': 'Organization', name: question.credit }
  return (
    <article className="reading garden-page">
      <StructuredData value={pageGraph(info, 'WebPage', {
        isPartOf: { '@id': absolute(gardenPath) + '#page' },
        about: { '@type': 'Thing', name: guide.title },
        ...(question && {
          author: credit, mainEntity: {
            '@type': 'Article', headline: guide.title, author: credit,
            inLanguage: 'zh-CN', datePublished: question.published, url: absolute(guide.path),
            image: info.image?.url,
          },
        }),
      })} />
      <Link className="back" href={gardenPath + '#' + guide.section}>← 家庭种菜指南</Link>
      {'cover' in guide ? (
        <div className={question ? 'garden-heading question-heading' : 'garden-heading'}>
          <h1><GuideText>{guide.title}</GuideText></h1>
          <Image src={guide.cover} alt={guide.illustration} width={204} height={204}
            sizes="(max-width: 680px) 31vw, 204px" loading="eager" />
        </div>
      ) : <h1>{guide.title}</h1>}
      {question && (
        <div className="byline">
          {question.credit}
          <time dateTime={question.published}>{question.published.slice(0, 10).replaceAll('-', '.')}</time>
        </div>
      )}
      <div className="prose">
        <p>{info.description}</p>
        {guide.section !== 'info' && <p><Link href={gardenPath + '#soil'}>算一算花盆要装多少土</Link></p>}
        <Markdown skipHtml components={{
          a: ({ href, children }) => href?.startsWith(gardenPath)
            ? <Link href={href}>{children}</Link>
            : <a href={href} rel="noreferrer">{children}</a>,
          img: ({ src, alt }) => typeof src === 'string' && src.startsWith('/garden/questions/')
            ? <Image unoptimized src={src} alt={alt ?? ''} width={1536} height={1024} /> : null,
        }}>{body}</Markdown>
        {related && <><h2>延伸阅读</h2><p><Link href={related.path}>{related.title}</Link></p></>}
        <p><Link href={gardenPath}>查看全部种菜方案和蔬菜</Link></p>
      </div>
    </article>
  )
}
