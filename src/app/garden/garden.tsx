import Image from 'next/image'
import Link from 'next/link'
import { absolute, pageGraph } from '@/lib/discovery'
import { guides, information } from '@/lib/garden'
import { StructuredData } from '../structured-data'
import { Explorer } from './explorer'
import './garden.css'

type Props = {
  info: { path: string; title: string; description: string }
}

export function Garden({ info }: Props) {
  return (
    <article className="garden">
      <StructuredData value={pageGraph(info, 'CollectionPage', {
        image: absolute('/agrihelp-tomato.webp'),
        about: { '@id': absolute('/#work-agrihelp') },
        mainEntity: {
          '@type': 'ItemList', numberOfItems: guides.length,
          itemListElement: guides.map(({ title, path }, i) => ({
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
      <section id="info" aria-label="指南说明">
        {information.map(page => <Link key={page.slug} href={page.path}>{page.title}</Link>)}
      </section>
    </article>
  )
}
