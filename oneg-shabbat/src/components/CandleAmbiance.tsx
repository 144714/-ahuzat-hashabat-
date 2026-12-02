import { useAppState } from '../context/AppState'

/** Soft visual candlefield for Hasidic night ambiance. */
export function CandleAmbiance() {
  const { candlelight } = useAppState()
  if (!candlelight) return null

  return (
    <div className="candle-field" aria-hidden>
      <span className="flame f1" />
      <span className="flame f2" />
      <span className="flame f3" />
      <span className="warm-veil" />
    </div>
  )
}
