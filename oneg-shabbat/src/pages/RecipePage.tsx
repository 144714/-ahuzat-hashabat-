import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getCategoryName, getRecipeById } from '../data'
import { useAppState } from '../context/AppState'
import { CookMode } from '../components/CookMode'
import { RecipeCard } from '../components/RecipeCard'
import { relatedRecipes, scaleIngredientLine } from '../lib/menuBuilder'
import { leftoversFor } from '../data/leftovers'
import { pairingFor } from '../data/pairings'
import { findSubs } from '../data/substitutions'

export function RecipePage() {
  const { id } = useParams()
  const recipe = id ? getRecipeById(id) : undefined
  const {
    isFavorite,
    toggleFavorite,
    pushRecent,
    notes,
    setNote,
    addShopFromIngredients,
    toast,
    guests,
  } = useAppState()

  const guestFactor = Math.round((guests / 6) * 100) / 100
  const [factor, setFactor] = useState(1)
  const [cookOpen, setCookOpen] = useState(false)
  const [pantry, setPantry] = useState<Record<string, boolean>>({})

  useEffect(() => {
    if (recipe) pushRecent(recipe.id)
  }, [recipe, pushRecent])

  useEffect(() => {
    setFactor(guestFactor)
  }, [guestFactor, id])

  const scaled = useMemo(
    () => recipe?.ingredients.map((line) => scaleIngredientLine(line, factor)) ?? [],
    [recipe, factor],
  )

  const subHints = useMemo(() => {
    if (!recipe) return [] as { line: string; swaps: string[] }[]
    return recipe.ingredients
      .map((line) => ({ line, swaps: findSubs(line) }))
      .filter((x) => x.swaps.length)
  }, [recipe])

  const related = useMemo(() => (recipe ? relatedRecipes(recipe) : []), [recipe])

  if (!recipe) {
    return (
      <section className="section">
        <div className="container empty-state">
          <p>המתכון לא נמצא.</p>
          <p style={{ marginTop: '1rem' }}>
            <Link className="btn" to="/browse">
              חזרה לכל המתכונים
            </Link>
          </p>
        </div>
      </section>
    )
  }

  async function share() {
    const url = window.location.href
    const payload = { title: recipe!.title, text: recipe!.blurb, url }
    try {
      if (navigator.share) await navigator.share(payload)
      else {
        await navigator.clipboard.writeText(url)
        toast('הקישור הועתק')
      }
    } catch {
      /* user cancelled */
    }
  }

  function addIngredientsToShop() {
    addShopFromIngredients(
      scaled.map((name) => ({ name, from: [recipe!.title] })),
    )
  }

  function togglePantry(line: string) {
    setPantry((prev) => ({ ...prev, [line]: !prev[line] }))
  }

  const haveCount = scaled.filter((l) => pantry[l]).length

  return (
    <article className="detail">
      {cookOpen ? (
        <CookMode recipe={recipe} factor={factor} onClose={() => setCookOpen(false)} />
      ) : null}

      <div className="detail-hero">
        <img src={recipe.image} alt={recipe.imageAlt} />
        <div className="detail-hero__veil" />
        <div className="container detail-hero__content">
          <Link className="back-link" to="/browse">
            ← חזרה למתכונים
          </Link>
          <p>{getCategoryName(recipe.category)}</p>
          <h1>{recipe.title}</h1>
          <p>{recipe.blurb}</p>
          <div className="action-row hero-actions">
            <button type="button" className="btn" onClick={() => setCookOpen(true)}>
              מצב בישול
            </button>
            <button
              type="button"
              className={`btn btn--ghost light ${isFavorite(recipe.id) ? 'is-on' : ''}`}
              onClick={() => toggleFavorite(recipe.id)}
            >
              {isFavorite(recipe.id) ? 'במועדפים' : 'שמירה למועדפים'}
            </button>
            <button type="button" className="btn btn--ghost light" onClick={share}>
              שיתוף
            </button>
            <button type="button" className="btn btn--ghost light" onClick={() => window.print()}>
              הדפסה
            </button>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="detail-panel print-panel">
          <div className="stats">
            <div className="stat">
              <small>מנות בסיס</small>
              <strong>{recipe.servings}</strong>
            </div>
            <div className="stat">
              <small>הכנה</small>
              <strong>{recipe.prepTime}</strong>
            </div>
            <div className="stat">
              <small>בישול</small>
              <strong>{recipe.cookTime}</strong>
            </div>
            <div className="stat">
              <small>כשרות</small>
              <strong>{recipe.kashrut}</strong>
            </div>
          </div>

          <div className="scaler">
            <span>התאמת כמויות</span>
            <div className="scaler__controls">
              {[0.5, 1, 1.5, 2, 3].map((f) => (
                <button
                  key={f}
                  type="button"
                  className={`chip-btn ${factor === f ? 'is-active' : ''}`}
                  onClick={() => setFactor(f)}
                >
                  ×{f}
                </button>
              ))}
            </div>
            <button type="button" className="btn btn--ghost" onClick={addIngredientsToShop}>
              הוספת מצרכים לקניות
            </button>
          </div>

          <div className="detail-grid">
            <div>
              <div className="inline-head">
                <h2>מצרכים</h2>
                <small>
                  במזווה: {haveCount}/{scaled.length}
                </small>
              </div>
              <ul className="ingredient-list pantry-list">
                {scaled.map((item) => (
                  <li key={item}>
                    <label>
                      <input
                        type="checkbox"
                        checked={Boolean(pantry[item])}
                        onChange={() => togglePantry(item)}
                      />
                      <span className={pantry[item] ? 'have' : ''}>{item}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2>אופן ההכנה</h2>
              <ol className="step-list">
                {recipe.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </div>

          <div style={{ marginTop: '2rem' }}>
            <h2>טיפים</h2>
            <ul className="tip-list">
              {recipe.tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
            <div className="tag-row">
              {recipe.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="pair-box">
            <h2>זיווג לשולחן</h2>
            <p>{pairingFor(recipe.id, recipe.category)}</p>
          </div>

          <div className="left-box">
            <h2>מה עושים עם שאריות</h2>
            <ul className="tip-list">
              {leftoversFor(recipe.id).map((idea) => (
                <li key={idea}>{idea}</li>
              ))}
            </ul>
          </div>

          {subHints.length ? (
            <div className="subs-box">
              <h2>החלפות חכמות</h2>
              <ul className="tip-list">
                {subHints.map((s) => (
                  <li key={s.line}>
                    <strong>{s.line.split(' ')[0]}…</strong> → {s.swaps.join(' · ')}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="notes-box">
            <h2>הערות אישיות</h2>
            <textarea
              className="field"
              rows={3}
              placeholder="מה שיניתם? כמה מלח אהבתם? נשמר במכשיר…"
              value={notes[recipe.id] ?? ''}
              onChange={(e) => setNote(recipe.id, e.target.value)}
            />
          </div>
        </div>

        {related.length ? (
          <div style={{ marginTop: '3rem' }}>
            <h2 className="section__title" style={{ fontSize: '1.7rem', marginBottom: '1rem' }}>
              אולי גם אלה לשולחן
            </h2>
            <div className="recipe-grid">
              {related.map((r, index) => (
                <RecipeCard key={r.id} recipe={r} index={index} />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </article>
  )
}
