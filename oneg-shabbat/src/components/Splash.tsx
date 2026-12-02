import { useEffect, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

export function Splash() {
  const [seen, setSeen] = useLocalStorage('oneg-splash-v3', false)
  const [show, setShow] = useState(!seen)
  const [phase, setPhase] = useState<'in' | 'out'>('in')

  function dismiss() {
    setPhase('out')
    window.setTimeout(() => {
      setShow(false)
      setSeen(true)
    }, 280)
  }

  useEffect(() => {
    if (seen) return
    const t1 = window.setTimeout(() => setPhase('out'), 900)
    const t2 = window.setTimeout(() => {
      setShow(false)
      setSeen(true)
    }, 1300)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [seen, setSeen])

  if (!show) return null

  return (
    <button
      type="button"
      className={`splash splash--${phase}`}
      aria-label="המשיכו לעונג שבת"
      onClick={dismiss}
    >
      <div className="splash__ring" />
      <p className="splash__brand">עונג שבת</p>
      <p className="splash__line">השולחן מתעורר</p>
      <p className="splash__hint">לחצו להמשך</p>
    </button>
  )
}
