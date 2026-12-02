import { useMemo, useState } from 'react'
import { useAppState } from '../context/AppState'

export function PlaceCardsPage() {
  const { guests } = useAppState()
  const [raw, setRaw] = useState('אמא\nאבא\nסבתא\nהאורחים')

  const names = useMemo(() => {
    const list = raw
      .split('\n')
      .map((n) => n.trim())
      .filter(Boolean)
    while (list.length < guests) list.push(`אורח/ת ${list.length + 1}`)
    return list.slice(0, Math.max(guests, list.length))
  }, [raw, guests])

  return (
    <section className="section">
      <div className="container">
        <div className="section__head">
          <div>
            <h1 className="section__title">כרטיסי מקום</h1>
            <p className="section__sub">
              שכבת אירוח — כרטיסים להדפסה ליד הצלחות. מבוסס על {guests} אורחים מהסטודיו.
            </p>
          </div>
          <button type="button" className="btn" onClick={() => window.print()}>
            הדפסה
          </button>
        </div>

        <textarea
          className="field no-print"
          rows={5}
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          placeholder="שם בכל שורה…"
          style={{ marginBottom: '1.25rem' }}
        />

        <div className="place-grid">
          {names.map((name) => (
            <article key={name} className="place-card">
              <p className="eyebrow">עונג שבת</p>
              <h2>{name}</h2>
              <p>שבת שלום</p>
              <div className="place-ornament" aria-hidden />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
