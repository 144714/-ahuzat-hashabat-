import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const ROWS = [
  ['Ctrl/⌘ K', 'לוח פקודות'],
  ['?', 'קיצורי דרך'],
  ['נגנו', 'ניגוני עונג שבת בפינה'],
  ['/leil', 'טקס ליל שבת'],
  ['/table', 'השולחן החי'],
  ['/havdalah', 'הבדלה'],
]

export function ShortcutsHelp() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '?' && !e.ctrlKey && !e.metaKey && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault()
        setOpen((o) => !o)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  if (!open) return null

  return (
    <div className="cmdk" role="dialog" aria-label="קיצורי דרך">
      <button type="button" className="cmdk__backdrop" aria-label="סגירה" onClick={() => setOpen(false)} />
      <div className="cmdk__panel shortcuts-panel">
        <h2 className="section__title" style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>
          שכבות קיצור
        </h2>
        <ul className="shortcuts-list">
          {ROWS.map(([k, v]) => (
            <li key={k}>
              <kbd>{k}</kbd>
              <span>{v}</span>
            </li>
          ))}
        </ul>
        <div className="action-row" style={{ marginTop: '1rem' }}>
          <Link className="btn" to="/leil" onClick={() => setOpen(false)}>
            ליל שבת
          </Link>
          <Link className="btn btn--ghost" to="/places" onClick={() => setOpen(false)}>
            כרטיסי מקום
          </Link>
        </div>
      </div>
    </div>
  )
}
