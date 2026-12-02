import { useEffect, useMemo, useState } from 'react'
import type { Recipe } from '../types'
import { scaleIngredientLine } from '../lib/menuBuilder'

interface Props {
  recipe: Recipe
  factor: number
  onClose: () => void
}

export function CookMode({ recipe, factor, onClose }: Props) {
  const [step, setStep] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => window.clearInterval(id)
  }, [running])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') setStep((s) => Math.min(recipe.steps.length - 1, s + 1))
      if (e.key === 'ArrowRight') setStep((s) => Math.max(0, s - 1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, recipe.steps.length])

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0')
  const ss = String(seconds % 60).padStart(2, '0')
  const progress = ((step + 1) / recipe.steps.length) * 100

  const ingredients = useMemo(
    () => recipe.ingredients.map((line) => scaleIngredientLine(line, factor)),
    [recipe.ingredients, factor],
  )

  return (
    <div className="cook-mode" role="dialog" aria-modal="true" aria-label="מצב בישול">
      <div className="cook-mode__bar">
        <button type="button" className="btn btn--ghost light" onClick={onClose}>
          סיום
        </button>
        <strong>{recipe.title}</strong>
        <div className="cook-timer">
          <button type="button" className="btn btn--ghost light" onClick={() => setRunning((r) => !r)}>
            {running ? 'השהה' : 'התחל טיימר'}
          </button>
          <span>
            {mm}:{ss}
          </span>
          <button type="button" className="btn btn--ghost light" onClick={() => setSeconds(0)}>
            איפוס
          </button>
        </div>
      </div>
      <div className="cook-progress" style={{ width: `${progress}%` }} />
      <div className="cook-mode__body">
        <aside>
          <h3>מצרכים {factor !== 1 ? `(×${factor})` : ''}</h3>
          <ul>
            {ingredients.map((ing) => (
              <li key={ing}>{ing}</li>
            ))}
          </ul>
        </aside>
        <div className="cook-step">
          <p className="eyebrow">
            שלב {step + 1} מתוך {recipe.steps.length}
          </p>
          <p className="cook-step__text">{recipe.steps[step]}</p>
          <div className="cook-nav">
            <button
              type="button"
              className="btn btn--ghost light"
              disabled={step === 0}
              onClick={() => setStep((s) => s - 1)}
            >
              הקודם
            </button>
            <button
              type="button"
              className="btn"
              disabled={step >= recipe.steps.length - 1}
              onClick={() => setStep((s) => s + 1)}
            >
              השלב הבא
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
