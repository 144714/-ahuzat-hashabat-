import type { CategoryId, Kashrut } from '../types'
import { categories } from '../data'

interface Props {
  query: string
  category: CategoryId | 'all'
  kashrut: Kashrut | 'all'
  onQueryChange: (value: string) => void
  onCategoryChange: (value: CategoryId | 'all') => void
  onKashrutChange: (value: Kashrut | 'all') => void
}

export function RecipeFilters({
  query,
  category,
  kashrut,
  onQueryChange,
  onCategoryChange,
  onKashrutChange,
}: Props) {
  return (
    <div className="toolbar" role="search">
      <input
        className="field"
        type="search"
        placeholder="חיפוש לפי שם, רכיב או תג…"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        aria-label="חיפוש מתכונים"
      />
      <select
        className="field"
        value={category}
        onChange={(e) => onCategoryChange(e.target.value as CategoryId | 'all')}
        aria-label="סינון לפי קטגוריה"
      >
        <option value="all">כל הקטגוריות</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
      <select
        className="field"
        value={kashrut}
        onChange={(e) => onKashrutChange(e.target.value as Kashrut | 'all')}
        aria-label="סינון לפי כשרות"
      >
        <option value="all">בשרי / חלבי / פרווה</option>
        <option value="בשרי">בשרי</option>
        <option value="חלבי">חלבי</option>
        <option value="פרווה">פרווה</option>
      </select>
    </div>
  )
}
