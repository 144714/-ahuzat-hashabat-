import { getRecipeById } from '../data'
import { MEAL_SLOTS } from '../lib/menuBuilder'
import { useAppState } from '../context/AppState'

export function SeudahPrintPage() {
  const { menu, guests, cityId } = useAppState()

  return (
    <section className="section seudah-print">
      <div className="container">
        <div className="section__head no-print">
          <div>
            <h1 className="section__title">כרטיס סעודה להדפסה</h1>
            <p className="section__sub">עיצוב נקי לשולחן — הדפיסו או שמרו כ־PDF.</p>
          </div>
          <button type="button" className="btn" onClick={() => window.print()}>
            הדפסה / PDF
          </button>
        </div>

        <div className="seudah-sheet">
          <header>
            <p className="brand-mark">עונג שבת</p>
            <h1>תפריט השבת</h1>
            <p>
              {guests} אורחים · {cityId}
            </p>
          </header>

          {(['friday', 'saturday'] as const).map((meal) => (
            <div key={meal} className="seudah-block">
              <h2>{meal === 'friday' ? 'סעודת ליל שישי' : 'סעודת שבת'}</h2>
              <ul>
                {MEAL_SLOTS.map((slot) => {
                  const id = menu[meal][slot.id]
                  const r = id ? getRecipeById(id) : undefined
                  return (
                    <li key={slot.id}>
                      <span>{slot.label}</span>
                      <strong>{r?.title ?? '—'}</strong>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}

          <footer>שבת שלום · נברך ונאכל יחד</footer>
        </div>
      </div>
    </section>
  )
}
