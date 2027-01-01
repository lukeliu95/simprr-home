import Image from 'next/image'
import Link from 'next/link'
import { catalog, projects, projectHref, repoUrl } from '@/lib/projects'
import { absolute, pageGraph, pageMetadata, projectList } from '@/lib/discovery'
import { StructuredData } from './structured-data'
import { Arrow } from './graphics'
import { Catalog } from './catalog'
import { PostList } from './post-list'

const entries = [
  ...projects.map(project => ({
    ...project, name: project.title + ' · ' + project.name, url: absolute('/projects/' + project.slug),
  })),
  ...catalog.flatMap(group => group.items.map(work => ({
    ...work, url: work.site ?? repoUrl(work.repo!),
    code: work.site && work.repo ? repoUrl(work.repo) : undefined,
  }))),
]
const info = {
  path: '/', title: 'SImprr · Luke 的个人项目、开源工具与博客',
  description: `浏览 Luke 在 SImprr 收录的 ${entries.length} 个个人项目，从家庭种菜指南、GitMap 到明读。按用途查找创作工具、日常应用、游戏与小说，访问网站或查看 GitHub 源码。`,
}
export const metadata = pageMetadata(info)

export default function Home() {
  return (
    <>
      <StructuredData value={pageGraph(info, 'CollectionPage', { mainEntity: projectList(entries) })} />
      <h1 className="edition"><span className="sr-only">SImprr · </span>Luke 的个人项目与博客</h1>
      <section id="featured" aria-label="精选项目">
        <ul className="projects">
          {projects.map((project, index) => (
            <li key={project.slug} id={'work-' + project.slug}>
              <Link className="project" href={projectHref(project)} data-project={project.slug}
                data-destination={project.url ? 'website' : 'detail'}>
                <div className="info">
                  <h2>{project.title}</h2>
                  <p>{project.summary}</p>
                  <span className="visit">
                    {project.action ?? (project.url ? '打开 ' : '了解 ') + project.name}
                    <Arrow diagonal={!!project.url}/>
                  </span>
                </div>
                <Image className="plate" src={project.cover} alt={project.illustration} width={1448} height={1086}
                  sizes="(max-width: 440px) calc(82vw - 39px), (max-width: 700px) 320px, (max-width: 1100px) 45vw, 490px" preload={index === 0} />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="journal" aria-labelledby="journal-title">
        <div className="section-head">
          <h2 id="journal-title">博客</h2>
          <Link href="/blog">全部文章 <Arrow /></Link>
        </div>
        <PostList limit={3} />
      </section>
      <Catalog groups={catalog} />
    </>
  )
}
