import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="brand-mark">עונג שבת</p>
          <p>מטבח · תפריט · קניות · זמנים · זמירות · ניגונים — חוויית שבת חסידית במקום אחד.</p>
          <p className="muted">
            ניגונים: kaphtziel (CC BY-NC-SA) · Ctrl/⌘ K לפקודות · נגנו מהפינה למוזיקת רקע
          </p>
        </div>
        <div className="footer-links">
          <Link to="/leil">ליל שבת</Link>
          <Link to="/havdalah">הבדלה</Link>
          <Link to="/table">שולחן חי</Link>
          <Link to="/places">כרטיסי מקום</Link>
          <Link to="/browse">מתכונים</Link>
          <Link to="/studio">סטודיו</Link>
          <Link to="/planner">תפריט</Link>
          <Link to="/collections">אוספים</Link>
          <Link to="/shopping">קניות</Link>
          <Link to="/spirit">זמירות</Link>
          <Link to="/seudah">כרטיס סעודה</Link>
          <Link to="/roulette">רולטה</Link>
          <Link to="/favorites">שלי</Link>
        </div>
      </div>
    </footer>
  )
}
