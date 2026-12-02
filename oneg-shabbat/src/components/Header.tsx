import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAppState } from '../context/AppState'
import { recipes } from '../data'

export function Header() {
  const { shopping, favorites, candlelight, setCandlelight } = useAppState()
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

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
        <Link to="/" className="brand-mark" onClick={() => setMenuOpen(false)}>
          עונג שבת
        </Link>

        <div className="header-search">
          <input
            className="field"
            type="search"
            placeholder="חיפוש · או Ctrl/⌘ K"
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

        <button
          type="button"
          className="nav-toggle"
          aria-label="תפריט"
          onClick={() => setMenuOpen((v) => !v)}
        >
          תפריט
        </button>

        <nav className={`nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="ניווט ראשי">
          <NavLink to="/leil" onClick={() => setMenuOpen(false)}>
            ליל שבת
          </NavLink>
          <NavLink to="/havdalah" onClick={() => setMenuOpen(false)}>
            הבדלה
          </NavLink>
          <NavLink to="/table" onClick={() => setMenuOpen(false)}>
            שולחן
          </NavLink>
          <NavLink to="/places" onClick={() => setMenuOpen(false)}>
            מקומות
          </NavLink>
          <NavLink to="/browse" onClick={() => setMenuOpen(false)}>
            מתכונים
          </NavLink>
          <NavLink to="/planner" onClick={() => setMenuOpen(false)}>
            תפריט
          </NavLink>
          <NavLink to="/studio" onClick={() => setMenuOpen(false)}>
            סטודיו
          </NavLink>
          <NavLink to="/collections" onClick={() => setMenuOpen(false)}>
            אוספים
          </NavLink>
          <NavLink to="/shopping" onClick={() => setMenuOpen(false)}>
            קניות{pendingShop ? <em className="badge">{pendingShop}</em> : null}
          </NavLink>
          <NavLink to="/spirit" onClick={() => setMenuOpen(false)}>
            זמירות
          </NavLink>
          <NavLink to="/favorites" onClick={() => setMenuOpen(false)}>
            שלי{favorites.length ? <em className="badge">{favorites.length}</em> : null}
          </NavLink>
          <button
            type="button"
            className={`candle-toggle ${candlelight ? 'is-on' : ''}`}
            onClick={() => setCandlelight(!candlelight)}
            title="מצב נרות"
          >
            נרות
          </button>
        </nav>
      </div>
    </header>
  )
}
