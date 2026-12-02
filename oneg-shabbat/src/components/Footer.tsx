import { Link } from 'react-router-dom'
import { recipes } from '../data'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="brand-mark">עונג שבת</p>
          <p>
            {recipes.length} מתכונים · אווירה חסידית · ניגונים ונרות — הכל לשולחן השבת.
          </p>
          <p className="muted">ניגונים: kaphtziel (CC BY-NC-SA) · Ctrl/⌘ K לחיפוש מהיר</p>
        </div>
        <div className="footer-links">
          <Link to="/browse">מתכונים</Link>
          <Link to="/collections">אוספים</Link>
          <Link to="/planner">תפריט</Link>
          <Link to="/shopping">קניות</Link>
          <Link to="/roulette">רולטה</Link>
          <Link to="/spirit">זמירות</Link>
          <Link to="/favorites">שלי</Link>
        </div>
      </div>
    </footer>
  )
}
