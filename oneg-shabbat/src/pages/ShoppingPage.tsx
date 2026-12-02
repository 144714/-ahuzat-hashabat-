import { useEffect, useMemo, useState } from 'react'
import { ConfettiBurst } from '../components/ConfettiBurst'
import { useAppState } from '../context/AppState'
import { collectIngredients } from '../lib/menuBuilder'

export function ShoppingPage() {
  const {
    shopping,
    toggleShopItem,
    clearCheckedShopping,
    setShopping,
    menu,
    addShopFromIngredients,
    toast,
  } = useAppState()
  const [manual, setManual] = useState('')
  const [celebrate, setCelebrate] = useState(false)

  const progress = useMemo(() => {
    if (!shopping.length) return 0
    return Math.round((shopping.filter((i) => i.checked).length / shopping.length) * 100)
  }, [shopping])

  useEffect(() => {
    if (shopping.length > 0 && progress === 100) {
      setCelebrate(true)
      const t = window.setTimeout(() => setCelebrate(false), 1800)
      return () => window.clearTimeout(t)
    }
  }, [progress, shopping.length])

  function syncFromMenu() {
    const ids = [
      ...Object.values(menu.friday),
      ...Object.values(menu.saturday),
    ].filter(Boolean) as string[]
    if (!ids.length) {
      toast('אין מתכונים בתפריט')
      return
    }
    addShopFromIngredients(collectIngredients(ids))
  }

  function addManual() {
    const name = manual.trim()
    if (!name) return
    setShopping([
      ...shopping,
      {
        id: `m-${Date.now()}`,
        name,
        from: ['ידני'],
        checked: false,
      },
    ])
    setManual('')
    toast('נוסף לרשימה')
  }

  function copyList() {
    const text = shopping
      .filter((i) => !i.checked)
      .map((i) => `☐ ${i.name}`)
      .join('\n')
    void navigator.clipboard.writeText(text || 'הרשימה ריקה')
    toast('הרשימה הועתקה')
  }

  return (
    <section className="section shopping-print">
      <ConfettiBurst show={celebrate} />
      <div className="container">
        <div className="section__head">
          <div>
            <h1 className="section__title">רשימת קניות חכמה</h1>
            <p className="section__sub">מאוחדת מתפריט השבת + תוספות ידניות. מסומנים נשמרים במכשיר.</p>
          </div>
          <div className="action-row">
            <button type="button" className="btn" onClick={syncFromMenu}>
              סנכרון מהתפריט
            </button>
            <button type="button" className="btn btn--ghost" onClick={copyList}>
              העתקה
            </button>
            <button type="button" className="btn btn--ghost" onClick={() => window.print()}>
              הדפסה
            </button>
            <button type="button" className="btn btn--ghost" onClick={clearCheckedShopping}>
              נקה מסומנים
            </button>
          </div>
        </div>

        <div className="progress-track" aria-hidden>
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <p className="muted" style={{ marginBottom: '1rem' }}>
          {progress}% הושלם · {shopping.length} פריטים
          {progress === 100 && shopping.length ? ' · כל הכבוד, המזווה מוכן' : ''}
        </p>

        <div className="shop-add">
          <input
            className="field"
            value={manual}
            onChange={(e) => setManual(e.target.value)}
            placeholder="הוסיפו מצרך ידנית…"
            onKeyDown={(e) => e.key === 'Enter' && addManual()}
          />
          <button type="button" className="btn" onClick={addManual}>
            הוספה
          </button>
        </div>

        {!shopping.length ? (
          <div className="empty-state">הרשימה ריקה — סנכרנו מהתפריט או הוסיפו מצרכים.</div>
        ) : (
          <ul className="shop-list">
            {shopping.map((item) => (
              <li key={item.id} className={item.checked ? 'is-checked' : ''}>
                <label>
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={() => toggleShopItem(item.id)}
                  />
                  <span>
                    <strong>{item.name}</strong>
                    <small>{item.from.join(' · ')}</small>
                  </span>
                </label>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
