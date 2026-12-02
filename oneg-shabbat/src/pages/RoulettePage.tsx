import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { categories, recipes } from '../data'
import type { CategoryId, Recipe } from '../types'
import { pickRandom } from '../lib/menuBuilder'
import { useAppState } from '../context/AppState'

export function RoulettePage() {
  const { unlock } = useAppState()
  const [spinning, setSpinning] = useState(false)
  const [picked, setPicked] = useState<Recipe | null>(null)
  const [category, setCategory] = useState<CategoryId | 'all'>('all')
  const [flash, setFlash] = useState<string>('')

  const pool = useMemo(
    () => (category === 'all' ? recipes : recipes.filter((r) => r.category === category)),
    [category],
  )

  function spin() {
    if (spinning || !pool.length) return
    setSpinning(true)
    setPicked(null)
    let i = 0
    const id = window.setInterval(() => {
      const r = pickRandom(pool)
      if (r) setFlash(r.title)
      i += 1
      if (i > 18) {
        window.clearInterval(id)
        const finalPick = pickRandom(pool) ?? null
        setPicked(finalPick)
        setFlash(finalPick?.title ?? '')
        setSpinning(false)
        unlock('roulette')
      }
    }, 70)
  }

  return (
    <section className="section">
      <div className="container narrow">
        <div className="section__head">
          <div>
            <h1 className="section__title">רולטת שבת</h1>
            <p className="section__sub">לא יודעים מה לבשל? סובבו — והשבת מחליטה.</p>
          </div>
        </div>

        <div className="roulette">
          <select
            className="field"
            value={category}
            onChange={(e) => setCategory(e.target.value as CategoryId | 'all')}
          >
            <option value="all">כל הקטגוריות</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <div className={`roulette-display ${spinning ? 'is-spinning' : ''}`}>
            <p className="eyebrow">המתכון שנבחר</p>
            <h2>{flash || 'לחצו על סובב'}</h2>
          </div>

          <button type="button" className="btn btn--xl" onClick={spin} disabled={spinning}>
            {spinning ? 'מסתובב…' : 'סובבו את הרולטה'}
          </button>

          {picked ? (
            <div className="roulette-result">
              <img src={picked.image} alt={picked.imageAlt} />
              <div>
                <h3>{picked.title}</h3>
                <p>{picked.blurb}</p>
                <Link className="btn" to={`/recipe/${picked.id}`}>
                  לעמוד המתכון
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
