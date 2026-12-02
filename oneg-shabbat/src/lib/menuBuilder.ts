import { recipes } from '../data/recipes'
import type { CategoryId, Kashrut, Recipe } from '../types'

export type MealSlot =
  | 'challah'
  | 'fish'
  | 'soup'
  | 'main'
  | 'side'
  | 'salad'
  | 'dessert'
  | 'drink'

export const MEAL_SLOTS: { id: MealSlot; label: string; categories: CategoryId[] }[] = [
  { id: 'challah', label: 'חלה / לחם', categories: ['challah'] },
  { id: 'fish', label: 'דג', categories: ['fish'] },
  { id: 'soup', label: 'מרק', categories: ['soup'] },
  { id: 'main', label: 'עיקרית', categories: ['meat', 'cholent'] },
  { id: 'side', label: 'תוספת', categories: ['sides', 'cholent'] },
  { id: 'salad', label: 'סלט', categories: ['salad'] },
  { id: 'dessert', label: 'קינוח', categories: ['dessert'] },
  { id: 'drink', label: 'משקה', categories: ['drinks'] },
]

export type MealKind = 'friday' | 'saturday'

export type PlannedMenu = Record<MealKind, Partial<Record<MealSlot, string>>>

export function emptyMenu(): PlannedMenu {
  return { friday: {}, saturday: {} }
}

export function pickRandom<T>(arr: T[]): T | undefined {
  if (!arr.length) return undefined
  return arr[Math.floor(Math.random() * arr.length)]
}

/** Build a balanced Shabbat table; prefer parve around dairy or meat consistency. */
export function generateSmartMenu(preference: Kashrut | 'mixed' = 'mixed'): PlannedMenu {
  const menu = emptyMenu()
  const used = new Set<string>()

  const pool = (cats: CategoryId[], kashrut: Kashrut | 'any') =>
    recipes.filter((r) => {
      if (used.has(r.id)) return false
      if (!cats.includes(r.category)) return false
      if (kashrut === 'any') return true
      return r.kashrut === kashrut || r.kashrut === 'פרווה'
    })

  for (const meal of ['friday', 'saturday'] as MealKind[]) {
    const mainKashrut: Kashrut =
      preference === 'mixed'
        ? meal === 'friday'
          ? 'בשרי'
          : Math.random() > 0.35
            ? 'בשרי'
            : 'חלבי'
        : preference

    for (const slot of MEAL_SLOTS) {
      let kashrut: Kashrut | 'any' = 'any'
      if (slot.id === 'main') kashrut = mainKashrut
      else if (['soup', 'side', 'fish'].includes(slot.id) && mainKashrut === 'בשרי')
        kashrut = 'בשרי'
      else if (mainKashrut === 'חלבי' && slot.id !== 'drink' && slot.id !== 'challah')
        kashrut = mainKashrut === 'חלבי' ? 'חלבי' : 'any'
      else if (mainKashrut === 'חלבי') kashrut = 'any'

      // Keep dairy mains with dairy/parve desserts only
      if (slot.id === 'dessert' && mainKashrut === 'בשרי') kashrut = 'פרווה' as Kashrut
      if (slot.id === 'dessert' && mainKashrut === 'חלבי') kashrut = 'any'
      if (slot.id === 'challah' || slot.id === 'drink' || slot.id === 'salad') kashrut = 'any'

      const candidates = pool(slot.categories, kashrut)
      const fallback = pool(slot.categories, 'any')
      const chosen = pickRandom(candidates.length ? candidates : fallback)
      if (chosen) {
        menu[meal][slot.id] = chosen.id
        used.add(chosen.id)
      }
    }
  }
  return menu
}

export function collectIngredients(ids: string[]): { name: string; from: string[] }[] {
  const map = new Map<string, string[]>()
  for (const id of ids) {
    const r = recipes.find((x) => x.id === id)
    if (!r) continue
    for (const ing of r.ingredients) {
      const key = ing.trim()
      const list = map.get(key) ?? []
      if (!list.includes(r.title)) list.push(r.title)
      map.set(key, list)
    }
  }
  return [...map.entries()].map(([name, from]) => ({ name, from }))
}

export function detectKashrutConflict(ids: string[]): string | null {
  const set = new Set(
    ids
      .map((id) => recipes.find((r) => r.id === id)?.kashrut)
      .filter(Boolean) as Kashrut[],
  )
  if (set.has('בשרי') && set.has('חלבי')) {
    return 'שימו לב: בתפריט יש גם בשרי וגם חלבי — ודאו הפרדה מלאה בשולחן ובכלים.'
  }
  return null
}

export function scaleIngredientLine(line: string, factor: number): string {
  if (factor === 1) return line
  return line.replace(/(\d+[\d./]*)/g, (raw) => {
    if (raw.includes('/')) {
      const [a, b] = raw.split('/').map(Number)
      if (!a || !b) return raw
      const n = (a / b) * factor
      return formatNumber(n)
    }
    const n = Number(raw) * factor
    if (Number.isNaN(n)) return raw
    return formatNumber(n)
  })
}

function formatNumber(n: number): string {
  const rounded = Math.round(n * 100) / 100
  return Number.isInteger(rounded) ? String(rounded) : String(rounded)
}

export function relatedRecipes(recipe: Recipe, limit = 3): Recipe[] {
  return recipes
    .filter(
      (r) =>
        r.id !== recipe.id &&
        (r.category === recipe.category ||
          r.kashrut === recipe.kashrut ||
          r.tags.some((t) => recipe.tags.includes(t))),
    )
    .slice(0, limit)
}
