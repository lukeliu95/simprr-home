import Image from 'next/image'
import Link from 'next/link'
import { absolute, pageGraph } from '@/lib/discovery'
import { archive, guides, languages, questions } from '@/lib/garden'
import { StructuredData } from '../structured-data'
import { Explorer } from './explorer'
import './garden.css'

type Props = {
  info: { path: string; title: string; description: string }
  standalone?: string
}

export function Garden({ info, standalone }: Props) {
  const contents = [...guides, ...questions]
  return (
    <article className="garden">
      <StructuredData value={pageGraph(info, 'CollectionPage', {
        image: absolute('/agrihelp-tomato.webp'),
        about: { '@id': absolute('/#work-agrihelp') },
        mainEntity: {
          '@type': 'ItemList', numberOfItems: contents.length,
          itemListElement: contents.map(({ title, path }, i) => ({
            '@type': 'ListItem', name: title, url: absolute(path), position: i + 1,
          })),
        },
      })} />
      <Link className="back" href="/#featured">← 返回首页</Link>
      <div className="garden-intro">
        <h1>家庭种菜指南</h1>
        <p>按日照选菜，查种植步骤，算花盆土量。</p>
        <Image src="/agrihelp-tomato.webp" width={1448} height={1086} alt="" sizes="(max-width: 700px) 24vw, 232px" />
      </div>
      <Explorer />
      <section id="languages">
        <h2>多语言种植指南</h2>
        <div className="garden-languages">
          {languages.map(([code, language]) => (
            <a key={code} lang={code} hrefLang={code} href={archive + '/' + code}>{language}</a>
          ))}
          {standalone && <a href={standalone}>独立版 AgriHelp</a>}
        </div>
      </section>
    </article>
  )
}
