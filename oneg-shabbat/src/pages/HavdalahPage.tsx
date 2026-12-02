import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAppState } from '../context/AppState'

const STEPS = [
  {
    title: 'הכנה',
    body: 'יין, בשמים ונר קלוע. האור האחרון של השבת לפני החול.',
  },
  {
    title: 'הנה אל ישועתי',
    body: 'פותחים בהודאה. כוס מלאה ביד ימין — ולב פתוח.',
  },
  {
    title: 'בורא פרי הגפן',
    body: 'שותים מהיין. הטעם מזכיר את קדושת היום שעבר.',
  },
  {
    title: 'בשמים',
    body: 'מריחים בשמים — משיבים את הנשמה היתרה שנפרדת.',
  },
  {
    title: 'בורא מאורי האש',
    body: 'מביטים בציפורניים לאור הנר הקלוע. אור החול חוזר בעדינות.',
  },
  {
    title: 'המבדיל',
    body: 'בין קודש לחול, בין אור לחושך, בין ישראל לעמים, בין יום השביעי לששת ימי המעשה.',
  },
  {
    title: 'שבוע טוב',
    body: 'כבים את הנר ביין. שרים אליהו הנביא. השבוע נפתח בברכה.',
  },
]

export function HavdalahPage() {
  const { setCandlelight, toast } = useAppState()
  const [step, setStep] = useState(0)
  const current = STEPS[step]

  function speak() {
    const u = new SpeechSynthesisUtterance(`${current.title}. ${current.body}`)
    u.lang = 'he-IL'
    u.rate = 0.9
    window.speechSynthesis?.cancel()
    window.speechSynthesis?.speak(u)
  }

  function finish() {
    setCandlelight(false)
    toast('שבוע טוב · הבדלה הסתיימה')
  }

  return (
    <section className="leil havdalah">
      <div className="leil__sky is-lit" aria-hidden>
        <div className="havdalah-flame" />
      </div>
      <div className="container leil__content">
        <p className="eyebrow">מוצאי שבת</p>
        <h1 className="section__title">הבדלה</h1>
        <p className="section__sub">שכבת סיום לשבת — יין, בשמים ואור קלוע.</p>

        <div className="leil-progress">
          <div style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
        </div>

        <article className="leil-card">
          <p className="eyebrow">
            שלב {step + 1} / {STEPS.length}
          </p>
          <h2>{current.title}</h2>
          <p className="leil-body">{current.body}</p>
          <div className="action-row">
            <button type="button" className="btn btn--ghost" onClick={speak}>
              הקראה
            </button>
            {step === STEPS.length - 1 ? (
              <button type="button" className="btn" onClick={finish}>
                שבוע טוב
              </button>
            ) : null}
            <Link className="btn btn--ghost" to="/spirit">
              זמירות
            </Link>
          </div>
        </article>

        <div className="leil-nav">
          <button
            type="button"
            className="btn btn--ghost"
            disabled={step === 0}
            onClick={() => setStep((s) => s - 1)}
          >
            הקודם
          </button>
          <button
            type="button"
            className="btn"
            disabled={step >= STEPS.length - 1}
            onClick={() => setStep((s) => s + 1)}
          >
            המשך
          </button>
        </div>
      </div>
    </section>
  )
}
