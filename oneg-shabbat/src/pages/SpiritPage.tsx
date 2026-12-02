import { useEffect } from 'react'
import { spiritPieces } from '../data/spirit'
import { useAppState } from '../context/AppState'

export function SpiritPage() {
  const { unlock, setCandlelight } = useAppState()

  useEffect(() => {
    unlock('spirit')
  }, [unlock])

  return (
    <section className="section">
      <div className="container">
        <div className="section__head">
          <div>
            <h1 className="section__title">ברכות, זמירות והשראה</h1>
            <p className="section__sub">רגעים של קדושה ליד השולחן — לא רק במטבח.</p>
          </div>
          <button type="button" className="btn" onClick={() => setCandlelight(true)}>
            הדליקו אווירת נרות
          </button>
        </div>

        <div className="spirit-grid">
          {spiritPieces.map((piece) => (
            <article key={piece.id} className="spirit-card">
              <p className="eyebrow">{piece.kind}</p>
              <h2>{piece.title}</h2>
              <p className="spirit-body">{piece.body}</p>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => {
                  const u = new SpeechSynthesisUtterance(piece.body)
                  u.lang = 'he-IL'
                  u.rate = 0.9
                  window.speechSynthesis?.cancel()
                  window.speechSynthesis?.speak(u)
                }}
              >
                הקראה
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
