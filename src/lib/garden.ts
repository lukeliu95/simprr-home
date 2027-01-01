import index from '../../garden/index.json'

export const gardenPath = '/projects/agrihelp'

function section<S extends string, T extends { slug: string }>(name: S, entries: T[]) {
  return entries.map(item => ({ ...item, section: name, path: gardenPath + '/' + name + '/' + item.slug }))
}

function withCover<T extends { section: string; slug: string; illustration: string }>(item: T) {
  return { ...item, cover: '/garden/' + item.section + '/' + item.slug + '.webp' }
}

export const plans = section('plans', index.plans).map(withCover)
export const vegetables = section('vegetables', index.vegetables).map(withCover)
export const questions = section('questions', index.questions).map(withCover)
export const information = section('info', index.info)
export const guides = [...plans, ...vegetables, ...questions]
export const gardenPages = [...guides, ...information]
