import { Link } from 'react-router-dom'

export function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="brand-mark">
          עונג שבת
        </Link>
        <nav className="nav-links" aria-label="ניווט ראשי">
          <Link to="/">דף הבית</Link>
          <Link to="/browse">חיפוש וסינון</Link>
        </nav>
      </div>
    </header>
  )
}
