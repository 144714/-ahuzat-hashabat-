import { useEffect, useState } from 'react'

export function ConfettiBurst({ show }: { show: boolean }) {
  const [bits, setBits] = useState<{ id: number; x: number; c: string; d: number }[]>([])

  useEffect(() => {
    if (!show) return
    const colors = ['#5c2a3a', '#b8956c', '#7a8f76', '#e8c98a', '#3f1c28']
    setBits(
      Array.from({ length: 36 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        c: colors[i % colors.length],
        d: 0.6 + Math.random() * 0.9,
      })),
    )
    const t = window.setTimeout(() => setBits([]), 1600)
    return () => window.clearTimeout(t)
  }, [show])

  if (!bits.length) return null

  return (
    <div className="confetti" aria-hidden>
      {bits.map((b) => (
        <span
          key={b.id}
          style={{
            insetInlineStart: `${b.x}%`,
            background: b.c,
            animationDuration: `${b.d}s`,
          }}
        />
      ))}
    </div>
  )
}
