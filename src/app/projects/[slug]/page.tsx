import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { projects } from '@/lib/projects'
import { Arrow } from '../../graphics'

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

async function getProject({ params }: PageProps<'/projects/[slug]'>) {
  const { slug } = await params
  return projects.find(project => project.slug === slug) ?? notFound()
}

export async function generateMetadata(props: PageProps<'/projects/[slug]'>) {
  const { name, title, summary } = await getProject(props)
  return { title: `${name} · ${title}`, description: summary }
}

export default async function Project(props: PageProps<'/projects/[slug]'>) {
  const project = await getProject(props)
  return (
    <article className="reading">
      <Link className="back" href="/#projects">← 返回项目目录</Link>
      <div className="project-heading">
        <div>
          <h1>{project.title}</h1>
          {project.url
            ? <a className="launch" href={project.url}>打开 {project.name} <Arrow diagonal /></a>
            : <p>{project.name}</p>}
        </div>
        {project.cover &&
          <Image className="plate" src={project.cover} alt="" width={1448} height={1086}
            sizes="(max-width: 520px) 30vw, 220px" preload />}
      </div>
      <div className="prose">
        {project.sections.map(({ heading, text }) => (
          <section key={heading}><h2>{heading}</h2><p>{text}</p></section>
        ))}
      </div>
    </article>
  )
}
