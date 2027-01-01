'use client'

import { useState } from 'react'
import { repoUrl, type Work, type WorkGroup } from '@/lib/projects'
import { Arrow } from './graphics'

function WorkRow({ work }: { work: Work }) {
  const { name, summary, site, repo } = work
  const code = repo ? repoUrl(repo) : undefined
  return (
    <li className="work">
      <a className={site ? 'work-main' : 'work-main repo-only'} href={site ?? code}>
        <span className="work-name">{name}</span>
        <span className="work-summary">{summary}</span>
        <span className="work-action">{site ? '网站' : 'GitHub'} <Arrow diagonal /></span>
      </a>
      {site && code &&
        <a className="work-code" aria-label={`在 GitHub 查看${name}的源码`} href={code}>
          GitHub <Arrow diagonal />
        </a>
      }
    </li>
  )
}

export function Catalog({ groups }: { groups: WorkGroup[] }) {
  const [selection, setSelection] = useState('全部')
  const options = ['全部', ...groups.map(group => group.category)]
  const shown = groups.filter(group => selection === '全部' || group.category === selection)
  const count = shown.reduce((n, group) => n + group.items.length, 0)
  return (
    <section className="catalog" id="projects" aria-labelledby="catalog-title">
      <div className="catalog-head">
        <h2 id="catalog-title">更多项目<sup aria-live="polite">{count}</sup></h2>
        <div className="filters" role="group" aria-label="按用途筛选">
          {options.map(option => (
            <button key={option} type="button" aria-pressed={option === selection}
              onClick={() => setSelection(option)}>
              {option}
            </button>
          ))}
        </div>
        <select aria-label="按用途筛选" value={selection}
          onChange={event => setSelection(event.target.value)}>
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
