import Image from 'next/image'
import Link from 'next/link'
import { projects, projectHref } from '@/lib/projects'
import { Arrow, Landscape } from './graphics'
import { PostList } from './post-list'

export default function Home() {
  return (
    <>
      <div className="intro">
        <div>
          <h1>Luke Liu<span>.</span></h1>
          <p>做产品，写代码，也写文章。</p>
        </div>
        <Landscape />
      </div>
      <section className="index" id="projects">
        <h2>项目</h2>
        <ul>
          {projects.map(project => (
            <li key={project.slug}>
              <Link className="project" href={projectHref(project)}>
                {project.icon && <Image className="emblem" src={project.icon} alt="" width={96} height={88}/>}
                <div className="info">
                  <h3>{project.name} <span>{project.title}</span></h3>
                  <p>{project.summary}</p>
                </div>
                <span className="visit">
                  <span>{project.url ? '打开网站' : '项目介绍'}</span>
                  <Arrow diagonal={!!project.url}/>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="index">
        <div className="section-head">
          <h2>博客</h2>
          <Link href="/blog">全部文章 <Arrow /></Link>
        </div>
        <PostList limit={3} />
      </section>
    </>
  )
}
