import { Link } from 'react-router-dom'
import { getRecipeById } from '../data'
import { ACHIEVEMENTS } from '../lib/achievements'
import { buildFridayTimeline, formatOffset } from '../lib/prepTimeline'
import { useAppState } from '../context/AppState'

export function StudioPage() {
  const {
    menu,
    guests,
    setGuests,
    candlelight,
    setCandlelight,
    ambiance,
    setAmbiance,
    achievements,
    cooked,
  } = useAppState()

  const timeline = buildFridayTimeline(menu)
  const fridayIds = Object.values(menu.friday).filter(Boolean) as string[]
  const guestFactor = Math.max(0.5, guests / 6)

  return (
    <section className="section">
      <div className="container">
        <div className="section__head">
          <div>
            <h1 className="section__title">סטודיו שבת</h1>
            <p className="section__sub">
              לוח הכנות לשישי, מספר אורחים, אווירה והישגים — מרכז השליטה של השולחן.
            </p>
          </div>
        </div>

        <div className="studio-grid">
          <div className="studio-card">
            <h2>אורחים וכמויות</h2>
            <p className="muted">בסיס המתכונים ≈ 6 מנות. התאימו את המכפיל לכל התפריט.</p>
            <div className="guest-slider">
              <input
                type="range"
                min={2}
                max={16}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
              />
              <strong>
                {guests} אורחים · מכפיל ×{guestFactor.toFixed(2)}
              </strong>
            </div>
          </div>

          <div className="studio-card">
            <h2>אווירה</h2>
            <div className="action-row">
              <button
                type="button"
                className={`btn ${candlelight ? '' : 'btn--ghost'}`}
                onClick={() => setCandlelight(!candlelight)}
              >
                {candlelight ? 'מצב נרות דולק' : 'הדלקת מצב נרות'}
              </button>
              <button
                type="button"
                className={`btn ${ambiance ? '' : 'btn--ghost'}`}
                onClick={() => setAmbiance(!ambiance)}
              >
                {ambiance ? 'צליל רקע פעיל' : 'צליל רקע עדין'}
              </button>
            </div>
            <p className="muted" style={{ marginTop: '0.75rem' }}>
              טיפ: Ctrl/⌘ K פותח לוח פקודות בכל מקום באתר.
            </p>
          </div>

          <div className="studio-card span-2">
            <h2>ציר זמן לשישי (אחורה מהנרות)</h2>
            {!timeline.length ? (
              <div className="empty-state">
                בנו תפריט ב־
                <Link to="/planner">מתכנן התפריט</Link> כדי לקבל לוח הכנות.
              </div>
            ) : (
              <ol className="timeline">
                {timeline.map((item) => (
                  <li key={item.id}>
                    <em>{formatOffset(item.startOffsetMin)}</em>
                    <div>
                      <strong>{item.title}</strong>
                      <span>
                        ~{item.durationMin} דק׳ · {item.label}
                      </span>
                      <Link to={`/recipe/${item.id}`}>למתכון</Link>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>

          <div className="studio-card">
            <h2>תפריט שישי המהיר</h2>
            <ul className="mini-menu">
              {fridayIds.length ? (
                fridayIds.map((id) => {
                  const r = getRecipeById(id)
                  return r ? (
                    <li key={id}>
                      <Link to={`/recipe/${id}`}>{r.title}</Link>
                    </li>
                  ) : null
                })
              ) : (
                <li className="muted">עדיין ריק</li>
              )}
            </ul>
          </div>

          <div className="studio-card">
            <h2>הישגים ({achievements.length}/{ACHIEVEMENTS.length})</h2>
            <div className="achieve-grid">
              {ACHIEVEMENTS.map((a) => (
                <div
                  key={a.id}
                  className={`achieve ${achievements.includes(a.id) ? 'is-on' : ''}`}
                >
                  <strong>{a.title}</strong>
                  <span>{a.description}</span>
                </div>
              ))}
            </div>
            <p className="muted" style={{ marginTop: '0.75rem' }}>
              בישלתם במצב בישול: {cooked.length} מתכונים
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
