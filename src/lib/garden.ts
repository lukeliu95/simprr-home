import index from '../../garden/index.json'

export const gardenPath = '/projects/agrihelp'
export const archive = 'https://simprr.com'

export const plans = index.plans.map(item => ({
  ...item, path: gardenPath + '/plans/' + item.slug, section: 'plans',
}))
export const vegetables = index.vegetables.map(item => ({
  ...item, path: gardenPath + '/vegetables/' + item.slug, section: 'vegetables',
}))
export const guides = [...plans, ...vegetables]

export const questions = [
  { crop: 'lettuce', title: '盆栽生菜浇水和采叶：看盆土、排水与叶片', slug: 'container-lettuce-water-harvest' },
  { crop: 'chili-pepper', title: '辣椒幼苗上阳台前怎么炼苗：从遮阴、避风到逐步见光', slug: 'pepper-seedlings-outdoor-acclimation' },
  { crop: 'cherry-tomato', title: '盆栽番茄多久浇一次水？先看盆土，再决定是否浇', slug: 'potted-tomato-watering' },
].map(item => ({ ...item, path: archive + '/zh/guides/' + item.slug }))

export const languages = [
  ['zh', '简体中文'], ['en', 'English'], ['fr', 'Français'], ['de', 'Deutsch'],
  ['es', 'Español'], ['ja', '日本語'], ['ko', '한국어'], ['ar', 'العربية'],
]
