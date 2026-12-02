import type { CategoryId, Kashrut, Recipe } from '../types'
import { categories } from './categories'
import { extraRecipes } from './extraRecipes'
import { megaRecipes } from './megaRecipes'
import { recipes as baseRecipes } from './recipes'

export { categories }

export const recipes: Recipe[] = [...baseRecipes, ...extraRecipes, ...megaRecipes]

export function getRecipeById(id: string): Recipe | undefined {
  return recipes.find((r) => r.id === id)
}

export function getCategoryName(id: CategoryId): string {
  return categories.find((c) => c.id === id)?.name ?? id
}

export function filterRecipes(opts: {
  query?: string
  category?: CategoryId | 'all'
  kashrut?: Kashrut | 'all'
}): Recipe[] {
  const q = opts.query?.trim().toLowerCase() ?? ''
  const category = opts.category ?? 'all'
  const kashrut = opts.kashrut ?? 'all'

  return recipes.filter((r) => {
    if (category !== 'all' && r.category !== category) return false
    if (kashrut !== 'all' && r.kashrut !== kashrut) return false
    if (!q) return true
    const hay = [r.title, r.blurb, ...r.tags, ...r.ingredients].join(' ').toLowerCase()
    return hay.includes(q)
  })
}

export const featuredIds = [
  'challah-classic',
  'chicken-soup',
  'cholent-classic',
  'salmon-honey-mustard',
  'roast-chicken',
  'chocolate-babka',
  'teiglach',
  'stuffed-peppers',
]

export function getFeaturedRecipes(): Recipe[] {
  return featuredIds
    .map((id) => getRecipeById(id))
    .filter((r): r is Recipe => Boolean(r))
}
