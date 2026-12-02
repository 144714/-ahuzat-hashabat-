import { useEffect, useState } from 'react'
import { cities } from '../data/cities'
import { useAppState } from '../context/AppState'
import {
  countdownParts,
  fetchShabbatTimes,
  formatTimeHe,
  type ShabbatTimes,
} from '../lib/shabbat'

export function ShabbatClock() {
  const { cityId, setCityId } = useAppState()
  const [data, setData] = useState<ShabbatTimes | null>(null)
  const [tick, setTick] = useState(0)
  const [loading, setLoading] = useState(true)
  const city = cities.find((c) => c.id === cityId) ?? cities[0]

  useEffect(() => {
    let alive = true
    setLoading(true)
    fetchShabbatTimes(city.geonameid).then((res) => {
      if (alive) {
        setData(res)
        setLoading(false)
      }
    })
    return () => {
      alive = false
    }
  }, [city.geonameid])

  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), 1000)
    return () => window.clearInterval(id)
  }, [])

  const cd = countdownParts(data?.candleLighting)
  void tick

  return (
    <section className="shabbat-clock" aria-label="זמני שבת">
      <div className="shabbat-clock__glow" aria-hidden />
      <div className="shabbat-clock__inner">
        <div>
          <p className="eyebrow">זמני שבת חיים</p>
          <h2>{loading ? 'טוען זמנים…' : data?.title || 'שבת קרובה'}</h2>
          {data?.hebrewDate ? <p className="muted light">{data.hebrewDate}</p> : null}
          {data?.parasha ? <p className="parasha">פרשת השבוע: {data.parasha}</p> : null}
          <label className="city-pick">
            <span>עיר</span>
            <select
              className="field"
              value={cityId}
              onChange={(e) => setCityId(e.target.value)}
            >
              {cities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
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
