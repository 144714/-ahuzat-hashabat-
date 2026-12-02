import { useEffect, useRef } from 'react'
import { useAppState } from '../context/AppState'

/** Soft visual candlefield + optional very quiet ambiance oscillator. */
export function CandleAmbiance() {
  const { candlelight, ambiance } = useAppState()
  const ctxRef = useRef<AudioContext | null>(null)
  const nodesRef = useRef<{ osc: OscillatorNode; gain: GainNode } | null>(null)

  useEffect(() => {
    if (!ambiance) {
      nodesRef.current?.osc.stop()
      nodesRef.current = null
      void ctxRef.current?.close()
      ctxRef.current = null
      return
    }
    try {
      const ctx = new AudioContext()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = 110
      gain.gain.value = 0.012
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start()
      ctxRef.current = ctx
      nodesRef.current = { osc, gain }
    } catch {
      /* audio blocked */
    }
    return () => {
      try {
        nodesRef.current?.osc.stop()
      } catch {
        /* already stopped */
      }
      nodesRef.current = null
      void ctxRef.current?.close()
      ctxRef.current = null
    }
  }, [ambiance])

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
