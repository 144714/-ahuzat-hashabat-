import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { categories, filterRecipes } from '../data'
import type { CategoryId, Kashrut } from '../types'
import { RecipeCard } from '../components/RecipeCard'
import { RecipeFilters } from '../components/RecipeFilters'

function isCategory(value: string | null): value is CategoryId {
  return categories.some((c) => c.id === value)
}

function isKashrut(value: string | null): value is Kashrut {
  return value === 'בשרי' || value === 'חלבי' || value === 'פרווה'
}

export function BrowsePage() {
  const [params, setParams] = useSearchParams()
  const initialCategory = params.get('category')
  const initialKashrut = params.get('kashrut')

  const [query, setQuery] = useState(params.get('q') ?? '')
  const [category, setCategory] = useState<CategoryId | 'all'>(
    isCategory(initialCategory) ? initialCategory : 'all',
  )
  const [kashrut, setKashrut] = useState<Kashrut | 'all'>(
    isKashrut(initialKashrut) ? initialKashrut : 'all',
  )

  const results = useMemo(
    () => filterRecipes({ query, category, kashrut }),
    [query, category, kashrut],
  )

  function syncParams(next: {
    query?: string
    category?: CategoryId | 'all'
    kashrut?: Kashrut | 'all'
  }) {
    const q = next.query ?? query
    const c = next.category ?? category
    const k = next.kashrut ?? kashrut
    const sp = new URLSearchParams()
    if (q.trim()) sp.set('q', q.trim())
    if (c !== 'all') sp.set('category', c)
    if (k !== 'all') sp.set('kashrut', k)
    setParams(sp, { replace: true })
  }

  return (
    <section className="section">
      <div className="container">
        <div className="section__head">
          <div>
            <h1 className="section__title">כל המתכונים</h1>
            <p className="section__sub">סננו לפי קטגוריה או כשרות, או חפשו לפי שם.</p>
          </div>
        </div>

        <RecipeFilters
          query={query}
          category={category}
          kashrut={kashrut}
          onQueryChange={(value) => {
            setQuery(value)
            syncParams({ query: value })
          }}
          onCategoryChange={(value) => {
            setCategory(value)
            syncParams({ category: value })
          }}
          onKashrutChange={(value) => {
            setKashrut(value)
            syncParams({ kashrut: value })
          }}
        />

        <p className="muted" style={{ marginBottom: '1rem' }}>
          נמצאו {results.length} מתכונים
        </p>

        {results.length === 0 ? (
          <div className="empty-state">לא נמצאו מתכונים תואמים. נסו ניסוח אחר או אפסו סינון.</div>
        ) : (
          <div className="recipe-grid">
            {results.map((recipe, index) => (
              <RecipeCard key={recipe.id} recipe={recipe} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
