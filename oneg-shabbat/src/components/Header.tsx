import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAppState } from '../context/AppState'
import { recipes } from '../data'

export function Header() {
  const { shopping, favorites } = useAppState()
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)

  const suggestions =
    q.trim().length < 1
      ? []
      : recipes
          .filter((r) => r.title.includes(q.trim()) || r.tags.some((t) => t.includes(q.trim())))
          .slice(0, 6)

  const pendingShop = shopping.filter((s) => !s.checked).length

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="brand-mark">
          עונג שבת
        </Link>

        <div className="header-search">
          <input
            className="field"
            type="search"
            placeholder="חיפוש מהיר…"
            value={q}
            onChange={(e) => {
              setQ(e.target.value)
              setOpen(true)
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => window.setTimeout(() => setOpen(false), 150)}
            aria-label="חיפוש מהיר"
          />
          {open && suggestions.length ? (
            <ul className="suggest-list">
              {suggestions.map((r) => (
                <li key={r.id}>
                  <Link to={`/recipe/${r.id}`} onClick={() => setQ('')}>
                    {r.title}
                    <small>{r.kashrut}</small>
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <nav className="nav-links" aria-label="ניווט ראשי">
          <NavLink to="/browse">מתכונים</NavLink>
          <NavLink to="/planner">תפריט</NavLink>
          <NavLink to="/shopping">
            קניות{pendingShop ? <em className="badge">{pendingShop}</em> : null}
          </NavLink>
          <NavLink to="/roulette">רולטה</NavLink>
          <NavLink to="/favorites">
            שלי{favorites.length ? <em className="badge">{favorites.length}</em> : null}
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
