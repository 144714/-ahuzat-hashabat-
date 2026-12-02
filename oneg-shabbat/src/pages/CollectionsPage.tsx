import { Link } from 'react-router-dom'
import { getRecipeById } from '../data'
import { collections } from '../data/collections'
import { useAppState } from '../context/AppState'
import { emptyMenu, type MealSlot } from '../lib/menuBuilder'

const SLOT_ORDER: MealSlot[] = [
  'challah',
  'fish',
  'soup',
  'main',
  'side',
  'salad',
  'dessert',
  'drink',
]

export function CollectionsPage() {
  const { replaceMenu, unlock, addShopFromIngredients, toast } = useAppState()

  function loadCollection(id: string) {
    const col = collections.find((c) => c.id === id)
    if (!col) return
    const menu = emptyMenu()
    col.recipeIds.forEach((rid, i) => {
      const slot = SLOT_ORDER[i]
      if (slot) menu.friday[slot] = rid
    })
    // Saturday gets a shifted subset
    col.recipeIds.slice(0, 6).forEach((rid, i) => {
      const slot = SLOT_ORDER[i]
      if (slot) menu.saturday[slot] = rid
    })
    replaceMenu(menu)
    unlock('collector')
    toast(`האוסף "${col.title}" נטען לתפריט`)
  }

  return (
    <section className="section">
      <div className="container">
        <div className="section__head">
          <div>
            <h1 className="section__title">אוספים מוכנים</h1>
            <p className="section__sub">תפריטי שבת מעוצבים מראש — טעינה בלחיצה למתכנן.</p>
          </div>
        </div>

        <div className="collection-grid">
          {collections.map((col) => (
            <article key={col.id} className="collection-card">
              <p className="eyebrow">{col.mood}</p>
              <h2>{col.title}</h2>
              <p>{col.blurb}</p>
              <ul>
                {col.recipeIds.map((id) => {
                  const r = getRecipeById(id)
                  return r ? (
                    <li key={id}>
                      <Link to={`/recipe/${id}`}>{r.title}</Link>
                    </li>
                  ) : null
                })}
              </ul>
              <div className="action-row">
                <button type="button" className="btn" onClick={() => loadCollection(col.id)}>
                  טעינה לתפריט
                </button>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => {
                    const items = col.recipeIds.flatMap((id) => {
                      const r = getRecipeById(id)
                      if (!r) return []
                      return r.ingredients.map((name) => ({ name, from: [r.title] }))
                    })
                    addShopFromIngredients(items)
                  }}
                >
                  לקניות
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
