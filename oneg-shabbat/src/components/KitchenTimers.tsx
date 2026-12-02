import { useEffect, useState } from 'react'
import { useAppState } from '../context/AppState'

interface Timer {
  id: string
  label: string
  remaining: number
  running: boolean
}

export function KitchenTimers() {
  const { toast } = useAppState()
  const [open, setOpen] = useState(false)
  const [timers, setTimers] = useState<Timer[]>([])
  const [mins, setMins] = useState(10)
  const [label, setLabel] = useState('שעון עצר למטבח')

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimers((prev) =>
        prev.map((t) => {
          if (!t.running || t.remaining <= 0) return t
          const remaining = t.remaining - 1
          if (remaining === 0) {
            queueMicrotask(() => toast(`שעון העצר הסתיים: ${t.label}`))
            try {
              const ctx = new AudioContext()
              const o = ctx.createOscillator()
              const g = ctx.createGain()
              o.frequency.value = 880
              g.gain.value = 0.04
              o.connect(g)
              g.connect(ctx.destination)
              o.start()
              window.setTimeout(() => {
                o.stop()
                void ctx.close()
              }, 350)
            } catch {
              /* התעלמות */
            }
          }
          return { ...t, remaining, running: remaining > 0 }
        }),
      )
    }, 1000)
    return () => window.clearInterval(id)
  }, [toast])

  function add() {
    setTimers((prev) => [
      ...prev,
      {
        id: `t-${Date.now()}`,
        label: label.trim() || 'שעון עצר',
        remaining: Math.max(1, mins) * 60,
        running: true,
      },
    ])
    setOpen(true)
  }

  const active = timers.filter((t) => t.remaining > 0)

  return (
    <div className={`kit-timers ${open ? 'is-open' : ''}`}>
      <button type="button" className="kit-timers__fab" onClick={() => setOpen((o) => !o)}>
        שעוני עצר{active.length ? ` (${active.length})` : ''}
      </button>
      {open ? (
        <div className="kit-timers__panel">
          <h3>שעוני עצר למטבח</h3>
          <div className="kit-timers__form">
            <input
              className="field"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="שם לשעון העצר"
              aria-label="שם לשעון העצר"
            />
            <input
              className="field"
              type="number"
              min={1}
              max={240}
              value={mins}
              onChange={(e) => setMins(Number(e.target.value))}
              aria-label="דקות"
            />
            <button type="button" className="btn" onClick={add}>
              הוספה
            </button>
          </div>
          <ul>
            {timers.map((t) => (
              <li key={t.id}>
                <span>
                  {t.label} · {String(Math.floor(t.remaining / 60)).padStart(2, '0')}:
                  {String(t.remaining % 60).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() =>
                    setTimers((prev) =>
                      prev.map((x) => (x.id === t.id ? { ...x, running: !x.running } : x)),
                    )
                  }
                >
                  {t.running ? 'השהה' : 'המשך'}
                </button>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => setTimers((prev) => prev.filter((x) => x.id !== t.id))}
                >
                  מחק
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  )
}
