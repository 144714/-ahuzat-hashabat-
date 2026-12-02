import { Link } from 'react-router-dom'
import { getRecipeById } from '../data'
import { useAppState } from '../context/AppState'
import { ACHIEVEMENTS } from '../lib/achievements'
import { buildFridayTimeline, formatOffset } from '../lib/prepTimeline'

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
    favorites,
    recent,
    notes,
    shopping,
    cityId,
    toast,
  } = useAppState()

  const timeline = buildFridayTimeline(menu)
  const fridayIds = Object.values(menu.friday).filter(Boolean) as string[]
  const guestFactor = Math.max(0.5, guests / 6)

  function exportBackup() {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      favorites,
      recent,
      notes,
      menu,
      shopping,
      guests,
      cityId,
      achievements,
      cooked,
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'oneg-shabbat-backup.json'
    a.click()
    URL.revokeObjectURL(url)
    toast('הגיבוי ירד לקובץ')
  }

  function importBackup(file: File) {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result)) as Record<string, unknown>
        if (data.favorites) localStorage.setItem('oneg-favs', JSON.stringify(data.favorites))
        if (data.recent) localStorage.setItem('oneg-recent', JSON.stringify(data.recent))
        if (data.notes) localStorage.setItem('oneg-notes', JSON.stringify(data.notes))
        if (data.menu) localStorage.setItem('oneg-menu', JSON.stringify(data.menu))
        if (data.shopping) localStorage.setItem('oneg-shop', JSON.stringify(data.shopping))
        if (data.guests != null) localStorage.setItem('oneg-guests', JSON.stringify(data.guests))
        if (data.cityId) localStorage.setItem('oneg-city', JSON.stringify(data.cityId))
        if (data.achievements)
          localStorage.setItem('oneg-achievements', JSON.stringify(data.achievements))
        if (data.cooked) localStorage.setItem('oneg-cooked', JSON.stringify(data.cooked))
        toast('הגיבוי שוחזר — מרעננים…')
        window.setTimeout(() => window.location.reload(), 600)
      } catch {
        toast('קובץ גיבוי לא תקין')
      }
    }
    reader.readAsText(file)
  }

  return (
    <section className="section">
      <div className="container">
        <div className="section__head">
          <div>
            <h1 className="section__title">סטודיו שבת</h1>
            <p className="section__sub">
              לוח הכנות לשישי, מספר אורחים, אווירה, הישגים וגיבוי מלא של הנתונים.
            </p>
          </div>
          <div className="action-row">
            <button type="button" className="btn btn--ghost" onClick={exportBackup}>
              ייצוא גיבוי
            </button>
            <label className="btn btn--ghost" style={{ cursor: 'pointer' }}>
              ייבוא גיבוי
              <input
                type="file"
                accept="application/json,.json"
                hidden
                onChange={(e) => {
                  const f = e.target.files?.[0]
                  if (f) importBackup(f)
                }}
              />
            </label>
            <Link className="btn" to="/seudah">
              כרטיס סעודה
            </Link>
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
            <h2>
              הישגים ({achievements.length}/{ACHIEVEMENTS.length})
            </h2>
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
