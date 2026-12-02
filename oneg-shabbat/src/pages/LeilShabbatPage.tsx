import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { getRecipeById } from '../data'
import { useAppState } from '../context/AppState'
import { fridayNightFlow } from '../lib/seudahFlow'
import { MEAL_SLOTS } from '../lib/menuBuilder'

export function LeilShabbatPage() {
  const { setCandlelight, unlock, menu, toast } = useAppState()
  const [step, setStep] = useState(0)
  const [lit, setLit] = useState(false)
  const current = fridayNightFlow[step]
  const progress = ((step + 1) / fridayNightFlow.length) * 100

  const fridayDishes = useMemo(() => {
    return MEAL_SLOTS.map((slot) => {
      const id = menu.friday[slot.id]
      const recipe = id ? getRecipeById(id) : undefined
      return { slot: slot.label, recipe }
    }).filter((x) => x.recipe)
  }, [menu.friday])

  function lightCandles() {
    setLit(true)
    setCandlelight(true)
    unlock('candlelight')
    toast('הנרות דולקים · שבת שלום')
  }

  function speak() {
    const u = new SpeechSynthesisUtterance(`${current.title}. ${current.body}`)
    u.lang = 'he-IL'
    u.rate = 0.92
    window.speechSynthesis?.cancel()
    window.speechSynthesis?.speak(u)
  }

  return (
    <section className="leil">
      <div className={`leil__sky ${lit ? 'is-lit' : ''}`} aria-hidden>
        <span className="star s1" />
        <span className="star s2" />
        <span className="star s3" />
        <span className="star s4" />
        <div className={`leil__candles ${lit ? 'on' : ''}`}>
          <i />
          <i />
        </div>
      </div>

      <div className="container leil__content">
        <p className="eyebrow">חוויית ליל שבת</p>
        <h1 className="section__title">היכנסו לשבת</h1>
        <p className="section__sub">
          טקס מודרך מהנרות עד ברכת המזון — עם האור, המילים והשולחן שלכם.
        </p>

        <div className="leil-progress">
          <div style={{ width: `${progress}%` }} />
        </div>

        <article className="leil-card">
          <p className="eyebrow">
            שלב {step + 1} / {fridayNightFlow.length}
          </p>
          <h2>{current.title}</h2>
          <p className="leil-body">{current.body}</p>

          <div className="action-row">
            {current.action === 'candles' ? (
              <button type="button" className="btn" onClick={lightCandles}>
                {lit ? 'הנרות דולקים' : 'הדליקו נרות'}
              </button>
            ) : null}
            <button type="button" className="btn btn--ghost" onClick={speak}>
              הקראה
            </button>
            {current.action === 'zemirot' ? (
              <Link className="btn btn--ghost" to="/spirit">
                לזמירות
              </Link>
            ) : null}
            {current.action === 'meal' ? (
              <Link className="btn btn--ghost" to="/table">
                לשולחן החי
              </Link>
            ) : null}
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
            disabled={step >= fridayNightFlow.length - 1}
            onClick={() => setStep((s) => s + 1)}
          >
            המשך הטקס
          </button>
        </div>

        {fridayDishes.length ? (
          <div className="leil-menu">
            <h3>מה מחכה על השולחן שלכם</h3>
            <ul>
              {fridayDishes.map((d) => (
                <li key={d.slot}>
                  <span>{d.slot}</span>
                  <Link to={`/recipe/${d.recipe!.id}`}>{d.recipe!.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="empty-state" style={{ marginTop: '1.5rem' }}>
            עדיין אין תפריט —{' '}
            <Link to="/planner">בנו אחד במתכנן</Link> או{' '}
            <Link to="/collections">טענו אוסף</Link>.
          </div>
        )}
      </div>
    </section>
  )
}
