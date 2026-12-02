import { useEffect, useState } from 'react'
import { cities } from '../data/cities'
import { useAppState } from '../context/AppState'
import { fetchShabbatTimes } from '../lib/shabbat'

/** Soft banner when Shabbat has entered for the selected city. */
export function ShabbatLock() {
  const { cityId, setCandlelight } = useAppState()
  const [active, setActive] = useState(false)

  useEffect(() => {
    let alive = true
    const city = cities.find((c) => c.id === cityId) ?? cities[0]

    async function check() {
      const data = await fetchShabbatTimes(city.geonameid)
      if (!alive || !data?.candleLighting) return
      const now = Date.now()
      const candles = new Date(data.candleLighting).getTime()
      const havdalah = data.havdalah ? new Date(data.havdalah).getTime() : candles + 25 * 3600000
      const inShabbat = now >= candles && now < havdalah
      setActive(inShabbat)
      if (inShabbat) setCandlelight(true)
    }

    void check()
    const id = window.setInterval(() => void check(), 60000)
    return () => {
      alive = false
      window.clearInterval(id)
    }
  }, [cityId, setCandlelight])

  if (!active) return null

  return (
    <div className="shabbat-lock" role="status">
      <strong>שבת שלום</strong>
      <span>נכנסה שבת לפי זמני העיר שבחרתם · מצב נרות דולק · שרו ניגונים ונחו</span>
    </div>
  )
}
