import index from '../../garden/index.json'

export const gardenPath = '/projects/agrihelp'

function section<S extends string, T extends { slug: string }>(name: S, entries: T[]) {
  return entries.map(item => ({ ...item, section: name, path: gardenPath + '/' + name + '/' + item.slug }))
}

export const plans = section('plans', index.plans)
export const vegetables = section('vegetables', index.vegetables)
export const questions = section('questions', index.questions)
export const information = section('info', index.info)
export const guides = [...plans, ...vegetables, ...questions]
export const gardenPages = [...guides, ...information]
