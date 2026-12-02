import { useEffect, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

export function Splash() {
  const [seen, setSeen] = useLocalStorage('oneg-splash-v2', false)
  const [show, setShow] = useState(!seen)
  const [phase, setPhase] = useState<'in' | 'out'>('in')

  useEffect(() => {
    if (seen) return
    const t1 = window.setTimeout(() => setPhase('out'), 1600)
    const t2 = window.setTimeout(() => {
      setShow(false)
      setSeen(true)
    }, 2200)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [seen, setSeen])

  if (!show) return null

  return (
    <div className={`splash splash--${phase}`} role="presentation">
      <div className="splash__ring" />
      <p className="splash__brand">עונג שבת</p>
      <p className="splash__line">השולחן מתעורר</p>
    </div>
  )
}
