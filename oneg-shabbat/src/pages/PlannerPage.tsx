import { Link } from 'react-router-dom'
import { getRecipeById, recipes } from '../data'
import { useAppState } from '../context/AppState'
import {
  MEAL_SLOTS,
  collectIngredients,
  detectKashrutConflict,
  generateSmartMenu,
  type MealKind,
  type MealSlot,
} from '../lib/menuBuilder'
import type { Kashrut } from '../types'

const MEALS: { id: MealKind; title: string; blurb: string }[] = [
  { id: 'friday', title: 'סעודת ליל שישי', blurb: 'קידוש, דגים, מרק ועיקרית חגיגית' },
  { id: 'saturday', title: 'סעודת שבת', blurb: 'חמין, קוגל וכל מה שנשאר חם' },
]

export function PlannerPage() {
  const { menu, setMenuSlot, replaceMenu, clearMenu, addShopFromIngredients, toast } =
    useAppState()

  const allIds = [
    ...Object.values(menu.friday),
    ...Object.values(menu.saturday),
  ].filter(Boolean) as string[]

  const conflict = detectKashrutConflict(allIds)

  function onGenerate(pref: Kashrut | 'mixed') {
    replaceMenu(generateSmartMenu(pref))
  }

  function exportShopping() {
    if (!allIds.length) {
      toast('הוסיפו מתכונים לתפריט קודם')
      return
    }
    addShopFromIngredients(collectIngredients(allIds))
  }

  return (
    <section className="section">
      <div className="container">
        <div className="section__head">
          <div>
            <h1 className="section__title">מתכנן שולחן השבת</h1>
            <p className="section__sub">
              בנו תפריט מלא לשישי ולשבת, עם מחולל חכם שמכבד בשרי/חלבי/פרווה.
            </p>
          </div>
          <div className="action-row">
            <button type="button" className="btn" onClick={() => onGenerate('mixed')}>
              מחולל תפריט חכם
            </button>
            <button type="button" className="btn btn--ghost" onClick={() => onGenerate('בשרי')}>
              תפריט בשרי
            </button>
            <button type="button" className="btn btn--ghost" onClick={() => onGenerate('חלבי')}>
              תפריט חלבי
            </button>
            <button type="button" className="btn btn--ghost" onClick={exportShopping}>
              יצוא לקניות
            </button>
            <button type="button" className="btn btn--ghost" onClick={clearMenu}>
              איפוס
            </button>
          </div>
        </div>

        {conflict ? <div className="banner warn">{conflict}</div> : null}

        <div className="planner-grid">
          {MEALS.map((meal) => (
            <div key={meal.id} className="planner-card">
              <header>
                <h2>{meal.title}</h2>
                <p>{meal.blurb}</p>
              </header>
              <div className="planner-slots">
                {MEAL_SLOTS.map((slot) => {
                  const selected = menu[meal.id][slot.id]
                  const recipe = selected ? getRecipeById(selected) : undefined
                  return (
                    <label key={slot.id} className="planner-slot">
                      <span>{slot.label}</span>
                      <select
                        className="field"
                        value={selected ?? ''}
                        onChange={(e) =>
                          setMenuSlot(
                            meal.id,
                            slot.id as MealSlot,
                            e.target.value || null,
                          )
                        }
                      >
                        <option value="">— בחרו מתכון —</option>
                        {recipes
                          .filter((r) => slot.categories.includes(r.category))
                          .map((r) => (
                            <option key={r.id} value={r.id}>
                              {r.title} ({r.kashrut})
                            </option>
                          ))}
                      </select>
                      {recipe ? (
                        <Link className="mini-link" to={`/recipe/${recipe.id}`}>
                          פתיחת מתכון
                        </Link>
                      ) : null}
                    </label>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
