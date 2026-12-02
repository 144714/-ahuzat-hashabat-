import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { recipes } from '../data'
import { collections } from '../data/collections'
import { useAppState } from '../context/AppState'

const PAGES = [
  { id: 'home', title: 'דף הבית', path: '/', hint: 'ראשי' },
  { id: 'leil', title: 'טקס ליל שבת', path: '/leil', hint: 'טקס' },
  { id: 'havdalah', title: 'הבדלה', path: '/havdalah', hint: 'מוצ״ש' },
  { id: 'table', title: 'השולחן החי', path: '/table', hint: 'שולחן' },
  { id: 'places', title: 'כרטיסי מקום', path: '/places', hint: 'אירוח' },
  { id: 'browse', title: 'כל המתכונים', path: '/browse', hint: 'מתכונים' },
  { id: 'planner', title: 'מתכנן תפריט', path: '/planner', hint: 'תפריט' },
  { id: 'shopping', title: 'רשימת קניות', path: '/shopping', hint: 'קניות' },
  { id: 'studio', title: 'סטודיו שבת', path: '/studio', hint: 'לוח הכנות' },
  { id: 'collections', title: 'אוספים מוכנים', path: '/collections', hint: 'אוסף' },
  { id: 'spirit', title: 'ברכות וזמירות', path: '/spirit', hint: 'רוח' },
  { id: 'roulette', title: 'רולטת שבת', path: '/roulette', hint: 'רולטה' },
  { id: 'favorites', title: 'השולחן שלי', path: '/favorites', hint: 'מועדפים' },
]

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const { candlelight, setCandlelight, toast } = useAppState()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const results = useMemo(() => {
    const query = q.trim().toLowerCase()
    const pageHits = PAGES.filter(
      (p) => !query || p.title.includes(q.trim()) || p.hint.includes(q.trim()),
    ).map((p) => ({ type: 'page' as const, ...p }))

    const recipeHits = recipes
      .filter(
        (r) =>
          !query ||
          r.title.toLowerCase().includes(query) ||
          r.tags.some((t) => t.toLowerCase().includes(query)),
      )
      .slice(0, 8)
      .map((r) => ({
        type: 'recipe' as const,
        id: r.id,
        title: r.title,
        path: `/recipe/${r.id}`,
        hint: r.kashrut,
      }))

    const collectionHits = collections
      .filter((c) => !query || c.title.includes(q.trim()) || c.mood.includes(q.trim()))
      .map((c) => ({
        type: 'collection' as const,
        id: c.id,
        title: c.title,
        path: '/collections',
        hint: c.mood,
      }))

    const actions = [
      {
        type: 'action' as const,
        id: 'toggle-candle',
        title: candlelight ? 'כבו מצב נרות' : 'הדליקו מצב נרות',
        path: '',
        hint: 'אווירה',
      },
    ]

    return [...actions, ...pageHits, ...collectionHits, ...recipeHits].slice(0, 14)
  }, [q, candlelight])

  function run(item: (typeof results)[number]) {
    if (item.type === 'action' && item.id === 'toggle-candle') {
      setCandlelight(!candlelight)
      toast(!candlelight ? 'מצב נרות דולק' : 'מצב נרות כבוי')
    } else if (item.path) {
      navigate(item.path)
    }
    setOpen(false)
    setQ('')
  }

  if (!open) return null

  return (
    <div className="cmdk" role="dialog" aria-modal="true" aria-label="לוח פקודות">
      <button type="button" className="cmdk__backdrop" aria-label="סגירה" onClick={() => setOpen(false)} />
      <div className="cmdk__panel">
        <input
          className="field"
          autoFocus
          placeholder="חפשו מתכון, עמוד או פעולה… (Ctrl/⌘ K)"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && results[0]) run(results[0])
          }}
        />
        <ul>
          {results.map((item) => (
            <li key={`${item.type}-${item.id}`}>
              <button type="button" onClick={() => run(item)}>
                <span>{item.title}</span>
                <small>{item.hint}</small>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
