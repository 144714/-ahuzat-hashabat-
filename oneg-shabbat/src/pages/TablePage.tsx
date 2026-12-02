import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { getRecipeById } from '../data'
import { useAppState } from '../context/AppState'
import { tableSeats } from '../lib/seudahFlow'
import type { MealSlot } from '../lib/menuBuilder'

const seatToMenu: Record<string, MealSlot> = {
  challah: 'challah',
  wine: 'drink',
  fish: 'fish',
  soup: 'soup',
  main: 'main',
  salad: 'salad',
  side: 'side',
  dessert: 'dessert',
  drink: 'drink',
}

export function TablePage() {
  const { menu, guests, candlelight } = useAppState()
  const friday = menu.friday

  return (
    <section className="section table-page">
      <div className="container">
        <div className="section__head">
          <div>
            <h1 className="section__title">השולחן החי</h1>
            <p className="section__sub">
              סעודת ליל שישי סביב השולחן — {guests} אורחים
              {candlelight ? ' · הנרות דולקים' : ''}.
            </p>
          </div>
          <div className="action-row">
            <Link className="btn" to="/leil">
              טקס ליל שבת
            </Link>
            <Link className="btn btn--ghost" to="/planner">
              עריכת תפריט
            </Link>
          </div>
        </div>

        <div className={`living-table ${candlelight ? 'is-lit' : ''}`}>
          <div className="living-table__cloth">
            <div className="living-table__center">
              <strong>עונג שבת</strong>
              <span>ליל שישי</span>
            </div>
            {tableSeats.map((seat) => {
              const slot = seatToMenu[seat.id]
              const id = slot ? friday[slot] : undefined
              const recipe = id ? getRecipeById(id) : undefined
              const style = { ['--a']: `${seat.angle}deg` } as CSSProperties
              return (
                <div
                  key={seat.id}
                  className={`table-seat ${recipe ? 'has-dish' : ''}`}
                  style={style}
                >
                  {recipe ? (
                    <Link to={`/recipe/${recipe.id}`} title={recipe.title}>
                      <img src={recipe.image} alt={recipe.imageAlt} />
                      <em>{seat.label}</em>
                    </Link>
                  ) : (
                    <span>
                      <em>{seat.label}</em>
                      <small>ריק</small>
                    </span>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        <p className="muted" style={{ textAlign: 'center', marginTop: '1.25rem' }}>
          לחצו על מנה כדי לפתוח את המתכון. מלאו מושבים דרך המתכנן או האוספים.
        </p>
      </div>
    </section>
  )
}
