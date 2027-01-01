import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { projects } from '@/lib/projects'
import { absolute, pageMetadata, pageGraph } from '@/lib/discovery'
import { StructuredData } from '../../structured-data'
import { Garden } from '../../garden/garden'
import { Arrow } from '../../graphics'

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

async function getProject({ params }: PageProps<'/projects/[slug]'>) {
  const { slug } = await params
  const project = projects.find(project => project.slug === slug) ?? notFound()
  const info = {
    path: '/projects/' + slug, title: `${project.title} · ${project.name} · SImprr`,
    description: project.summary,
  }
  return { ...project, info }
}

export async function generateMetadata(props: PageProps<'/projects/[slug]'>) {
  return pageMetadata((await getProject(props)).info)
}

export default async function Project(props: PageProps<'/projects/[slug]'>) {
  const project = await getProject(props)
  if (project.slug === 'agrihelp') {
    const standalone = process.env.NODE_ENV === 'development' && process.env.AGRIHELP_LOCAL_URL
      ? process.env.AGRIHELP_LOCAL_URL : process.env.AGRIHELP_URL
    return <Garden info={project.info} standalone={standalone} />
  }
  return (
    <article className="reading">
      <StructuredData value={pageGraph(project.info, 'WebPage', {
        image: absolute(project.cover),
        mainEntity: { '@id': absolute('/#work-' + project.slug), '@type': 'CreativeWork',
          name: project.title, alternateName: project.name, description: project.summary },
      })} />
      <Link className="back" href="/#featured">← 返回首页</Link>
      <div className="project-heading">
        <div>
          <h1>{project.title}</h1>
          {project.url
            ? <a className="launch" href={project.url} data-project={project.slug} data-destination="website">打开 {project.name} <Arrow diagonal /></a>
            : <p>{project.name}</p>}
        </div>
        <Image className="plate" src={project.cover} alt={project.illustration} width={1448} height={1086}
          sizes="(max-width: 520px) 30vw, 220px" preload />
      </div>
      <div className="prose">
        {project.sections?.map(({ heading, text }) => (
          <section key={heading}><h2>{heading}</h2><p>{text}</p></section>
        ))}
      </div>
    </article>
  )
}
