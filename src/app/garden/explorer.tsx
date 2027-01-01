'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, useSyncExternalStore } from 'react'
import { plans, questions, vegetables } from '@/lib/garden'
import { Arrow } from '../graphics'
import { GuideText } from './guide-text'
import { Soil } from './soil'

// 兼容旧中文搜索链接，同时保留预渲染的完整目录。
function subscribe(update: () => void) {
  window.addEventListener('popstate', update)
  return () => window.removeEventListener('popstate', update)
}

function queryFromUrl() {
  return (new URLSearchParams(window.location.search).get('q') ?? '').slice(0, 60)
}

export function Explorer() {
  const initial = useSyncExternalStore(subscribe, queryFromUrl, () => '')
  const [query, setQuery] = useState<string>()
  const term = query ?? initial
  const [light, setLight] = useState('')
  const terms = term.trim().split(/\s+/).filter(Boolean)
  const searching = !!terms.length || !!light
  const matches = (text: string) => terms.every(term => text.includes(term))
  const includes = (entry: typeof plans[number] | typeof vegetables[number]) =>
    (!light || entry.light === light) && matches([entry.title, entry.light, entry.sun, ...entry.tags].join(' '))
  const crops = vegetables.filter(includes)
  const spaces = plans.filter(includes)
  const articles = questions.filter(q => {
    const crop = vegetables.find(v => v.slug === q.crop)
    return crop && includes({ ...crop, title: q.title + ' ' + crop.title })
  })
  const count = crops.length + spaces.length + articles.length

  function clear() {
    setQuery('')
    setLight('')
  }

  const cropList = crops.length > 0 && (
    <section id="vegetables">
      <h2>蔬菜与香草 <sup>{crops.length}</sup></h2>
      <ul className="garden-crops">
        {crops.map(crop => (
          <li key={crop.slug}>
            <Link href={crop.path} prefetch={false}>
              <Image src={crop.cover} alt="" width={128} height={128} sizes="(max-width: 760px) 100px, 128px" />
              <h3>{crop.title}</h3>
              <span><GuideText>{crop.sun}</GuideText></span>
              <span>采收约需 {crop.harvest}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )

  const reading = articles.length > 0 && (
    <section id="questions">
      <h2>种植问答 <sup>{articles.length}</sup></h2>
      <ul className="garden-plans">
        {articles.map(q => (
          <li key={q.slug}><Link href={q.path}><h3>{q.title}</h3><Arrow /></Link></li>
        ))}
      </ul>
    </section>
  )

  return (
    <>
      <div className="garden-toolbar">
        <search id="search">
          <input type="search" aria-label="搜索种菜指南" placeholder="搜菜名、季节或环境"
            maxLength={60} value={term} onChange={e => setQuery(e.target.value)} />
          <select aria-label="按光照筛选" value={light} onChange={e => setLight(e.target.value)}>
            <option value="">全部光照</option>
            <option>散射光</option>
            <option>半日照</option>
            <option>充足日照</option>
          </select>
        </search>
        <div className="garden-jump">
          {searching ? <button onClick={clear}>清除筛选</button> : <>
            <a href="#plans">选方案</a>
            <a href="#vegetables">查蔬菜</a>
            <a href="#questions">种植问答</a>
          </>}
          <a href="#soil">算土量</a>
        </div>
      </div>
      <p role="status" className={searching ? 'garden-status' : 'sr-only'}>
        {searching && (count ? '找到 ' + count + ' 项' : '没有匹配的指南。试试「生菜」或「北阳台」，也可以清除筛选。')}
      </p>
      {searching && cropList}
      {searching && reading}
      <div className="garden-columns">
        {spaces.length > 0 && (
          <section id="plans">
            <h2>居家种菜方案 <sup>{spaces.length}</sup></h2>
            <ul className="garden-plans">
              {spaces.map(plan => (
                <li key={plan.slug}>
                  <Link href={plan.path} prefetch={false}>
                    <Image src={plan.cover} alt="" width={88} height={88} sizes="(max-width: 760px) 68px, 88px" />
                    <div>
                      <h3><GuideText>{plan.title}</GuideText></h3>
                      <span><GuideText>{plan.sun}</GuideText></span>
                    </div>
                    <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <Soil />
      </div>
      {!searching && cropList}
      {!searching && reading}
    </>
  )
}
