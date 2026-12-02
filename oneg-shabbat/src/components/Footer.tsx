import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="brand-mark">עונג שבת</p>
          <p>שולחן מלא, מתכונים אמיתיים, וכלים שמלווים אתכם מהקניות עד הקינוח.</p>
        </div>
        <div className="footer-links">
          <Link to="/browse">מתכונים</Link>
          <Link to="/planner">מתכנן תפריט</Link>
          <Link to="/shopping">רשימת קניות</Link>
          <Link to="/roulette">רולטה</Link>
          <Link to="/favorites">השולחן שלי</Link>
        </div>
      </div>
    </footer>
  )
}
