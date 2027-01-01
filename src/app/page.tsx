import Image from 'next/image'
import Link from 'next/link'
import { projects, projectHref } from '@/lib/projects'
import { Arrow } from './graphics'
import { PostList } from './post-list'

export default function Home() {
  return (
    <>
      <h1 className="sr-only">SImprr</h1>
      <section id="projects" aria-label="项目">
        <ul className="projects">
          {projects.map((project, index) => (
            <li key={project.slug}>
              <Link className="project" href={projectHref(project)}>
                <div className="info">
                  <h2>{project.title}</h2>
                  <p>{project.summary}</p>
                  <span className="visit">
                    {project.url ? '打开' : '了解'} {project.name}
                    <Arrow diagonal={!!project.url}/>
                  </span>
                </div>
                {index === 0 && project.cover &&
                  <Image className="plate" src={project.cover} alt="" width={1448} height={1086}
                    sizes="(max-width: 700px) 78vw, (max-width: 1100px) 45vw, 490px" preload />}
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
    </>
  )
}
