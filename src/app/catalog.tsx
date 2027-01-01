'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { recordFilter } from './analytics'
import { repoUrl, type Work, type WorkGroup } from '@/lib/projects'
import { Arrow } from './graphics'

function WorkRow({ work }: { work: Work }) {
  const { name, summary, cover, illustration, site, repo } = work
  const code = repo ? repoUrl(repo) : undefined
  return (
    <li className="work" id={'work-' + work.slug}>
      <Image className="work-art" src={cover} alt={illustration} width={640} height={640}
        sizes="(max-width: 520px) 28vw, (max-width: 860px) 21vw, 155px" />
      <div className="work-copy">
        <h4 className="work-name">{name}</h4>
        <p className="work-summary">{summary}</p>
        <div className="work-links">
          <a className="work-main" href={site ?? code} data-project={work.slug}
            data-destination={site ? 'website' : 'github'} aria-label={site ? `打开网站 · ${name}` : `GitHub · ${name}`}>
            {site ? '打开网站' : 'GitHub'} <Arrow diagonal />
          </a>
          {site && code &&
            <a className="work-code" aria-label={`GitHub · 查看 ${name} 的源码`} href={code}
              data-project={work.slug} data-destination="github">
              GitHub <Arrow diagonal />
            </a>
          }
        </div>
      </div>
    </li>
  )
}

export function Catalog({ groups }: { groups: WorkGroup[] }) {
  const [selection, setSelection] = useState('全部')
  const options = ['全部', ...groups.map(group => group.category)]
  const shown = groups.filter(group => selection === '全部' || group.category === selection)
  const count = shown.reduce((n, group) => n + group.items.length, 0)
  function choose(category: string) {
    if (category === selection) return
    setSelection(category)
    recordFilter(category)
  }
  useEffect(() => {
    function revealProject() {
      const id = location.hash.slice(1)
      if (!id.startsWith('work-') || document.getElementById(id)) return
      setSelection('全部')
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    }
    window.addEventListener('hashchange', revealProject)
    return () => window.removeEventListener('hashchange', revealProject)
  }, [])
  return (
    <section className="catalog" id="projects" aria-labelledby="catalog-title">
      <div className="catalog-head">
        <h2 id="catalog-title">更多项目<sup aria-live="polite">{count}</sup></h2>
        <div className="filters" role="group" aria-label="按用途筛选">
          {options.map(option => (
            <button key={option} type="button" aria-pressed={option === selection}
              onClick={() => choose(option)}>
              {option}
            </button>
          ))}
        </div>
        <select aria-label="按用途筛选" value={selection}
          onChange={event => choose(event.target.value)}>
          {options.map(option => <option key={option}>{option}</option>)}
        </select>
      </div>
      {shown.map(({ category, items }) => (
        <section className="collection" key={category}>
          <h3>{category}</h3>
          <ul>{items.map(work => <WorkRow key={work.name} work={work} />)}</ul>
        </section>
      ))}
    </section>
  )
}
