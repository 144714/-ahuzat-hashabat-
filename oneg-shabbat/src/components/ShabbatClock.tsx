import { useEffect, useState } from 'react'
import {
  countdownParts,
  fetchJerusalemShabbat,
  formatTimeHe,
  type ShabbatTimes,
} from '../lib/shabbat'

export function ShabbatClock() {
  const [data, setData] = useState<ShabbatTimes | null>(null)
  const [tick, setTick] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    fetchJerusalemShabbat().then((res) => {
      if (alive) {
        setData(res)
        setLoading(false)
      }
    })
    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), 1000)
    return () => window.clearInterval(id)
  }, [])

  const cd = countdownParts(data?.candleLighting)
  void tick

  return (
    <section className="shabbat-clock" aria-label="זמני שבת בירושלים">
      <div className="shabbat-clock__glow" aria-hidden />
      <div className="shabbat-clock__inner">
        <div>
          <p className="eyebrow">זמני שבת · ירושלים</p>
          <h2>{loading ? 'טוען זמנים…' : data?.title || 'שבת קרובה'}</h2>
          {data?.hebrewDate ? <p className="muted">{data.hebrewDate}</p> : null}
        </div>
        <div className="clock-grid">
          <div className="clock-pill">
            <small>הדלקת נרות</small>
            <strong>{formatTimeHe(data?.candleLighting)}</strong>
          </div>
          <div className="clock-pill">
            <small>הבדלה</small>
            <strong>{formatTimeHe(data?.havdalah)}</strong>
          </div>
        </div>
        {cd ? (
          <div className="countdown" role="timer">
            <span>{cd.label}</span>
            <div className="countdown__digits">
              {!cd.passed && cd.days > 0 ? <em>{cd.days}י׳</em> : null}
              <em>{String(cd.hours).padStart(2, '0')}</em>:
              <em>{String(cd.minutes).padStart(2, '0')}</em>:
              <em>{String(cd.seconds).padStart(2, '0')}</em>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}
