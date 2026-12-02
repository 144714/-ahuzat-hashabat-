import { Link } from 'react-router-dom'
import { categories, getFeaturedRecipes, recipes } from '../data'
import { RecipeCard } from '../components/RecipeCard'
import { MomentRecipe } from '../components/MomentRecipe'
import { Reveal } from '../components/Reveal'
import { ShabbatClock } from '../components/ShabbatClock'
import { useAppState } from '../context/AppState'
import { getRecipeById } from '../data'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=1800&q=80'

export function HomePage() {
  const featured = getFeaturedRecipes()
  const { recent, favorites } = useAppState()
  const recentRecipes = recent
    .map((id) => getRecipeById(id))
    .filter(Boolean)
    .slice(0, 3)

  return (
    <>
      <section className="hero" aria-label="פתח">
        <div className="hero__media">
          <img src={HERO_IMAGE} alt="חלות זהובות טריות לשולחן השבת" />
          <div className="hero__veil" />
          <div className="hero__orbs" aria-hidden>
            <span />
            <span />
            <span />
          </div>
        </div>
        <div className="container hero__content">
          <p className="hero__brand">עונג שבת</p>
          <h1 className="hero__headline">השולחן מתמלא ריחות של בית</h1>
          <p className="hero__lead">
            טקס נרות, שולחן חי, ניגונים חסידיים, {recipes.length} מתכונים ומערכת שלמה לשבת מושלמת.
          </p>
          <div className="action-row hero-actions hero-cta-stack">
            <Link className="btn" to="/leil">
              היכנסו לליל שבת
            </Link>
            <Link className="btn btn--ghost light" to="/table">
              השולחן החי
            </Link>
            <Link className="btn btn--ghost light" to="/browse">
              מתכונים
            </Link>
          </div>
          <div className="mega-stat">
            <span>{recipes.length} מתכונים</span>
            <span>טקס + הבדלה</span>
            <span>5 ניגונים + ויזואלייזר</span>
            <span>שולחן + כרטיסי מקום</span>
          </div>
          <div className="layer-chip-row">
            <span className="layer-chip">שכבת כוכבים</span>
            <span className="layer-chip">שכבת אותיות</span>
            <span className="layer-chip">שכבת וינייט</span>
            <span className="layer-chip">שכבת נרות</span>
            <span className="layer-chip">שכבת ניגונים</span>
            <span className="layer-chip">? לקיצורים</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2.5rem', paddingBottom: '1rem' }}>
        <div className="container">
          <Reveal>
            <div className="hasidic-ribbon">
              <p>
                אווירה חסידית אפלה · לחצו <strong>נגנו</strong> בפינה לניגוני עונג שבת ברקע ·{' '}
                <kbd>Ctrl</kbd>/<kbd>⌘</kbd>+<kbd>K</kbd>
              </p>
              <Link className="btn btn--ghost" to="/spirit">
                ברכות וזמירות
              </Link>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <ShabbatClock />
          </Reveal>
          <Reveal delay={120}>
            <MomentRecipe />
          </Reveal>
        </div>
      </section>

      <section className="section feature-strip" id="features">
        <div className="container">
          <div className="section__head">
            <div>
              <h2 className="section__title">חוויה שלמה לשבת</h2>
              <p className="section__sub">לא רק מתכונים — מערכת שמלווה מהקניות ועד הכף האחרונה.</p>
            </div>
          </div>
          <Reveal>
          <div className="feature-grid feature-grid--dense">
            <Link to="/leil" className="feature-tile">
              <strong>טקס ליל שבת</strong>
              <span>מהנרות עד ברכת המזון — מודרך ומואר</span>
            </Link>
            <Link to="/havdalah" className="feature-tile">
              <strong>הבדלה</strong>
              <span>יין, בשמים ואור קלוע למוצאי שבת</span>
            </Link>
            <Link to="/table" className="feature-tile">
              <strong>השולחן החי</strong>
              <span>סעודה עגולה עם המנות שלכם סביב האור</span>
            </Link>
            <Link to="/places" className="feature-tile">
              <strong>כרטיסי מקום</strong>
              <span>שמות ליד הצלחות — מוכנים להדפסה</span>
            </Link>
            <Link to="/studio" className="feature-tile">
              <strong>סטודיו שבת</strong>
              <span>ציר זמן להכנות, אורחים, נרות והישגים</span>
            </Link>
            <Link to="/planner" className="feature-tile">
              <strong>מתכנן תפריט חכם</strong>
              <span>שישי + שבת עם איזון כשרות ומחולל אוטומטי</span>
            </Link>
            <Link to="/collections" className="feature-tile">
              <strong>אוספים מוכנים</strong>
              <span>אשכנזי, מודרני, חמין, חלבי ועוד</span>
            </Link>
            <Link to="/shopping" className="feature-tile">
              <strong>רשימת קניות</strong>
              <span>איחוד מצרכים, סימון, העתקה והדפסה</span>
            </Link>
            <Link to="/spirit" className="feature-tile">
              <strong>ברכות וזמירות</strong>
              <span>נרות, קידוש, שלום עליכם והקראה</span>
            </Link>
            <Link to="/roulette" className="feature-tile">
              <strong>רולטת שבת</strong>
              <span>כשאין השראה — הספינים מחליטים</span>
            </Link>
            <Link to="/seudah" className="feature-tile">
              <strong>כרטיס סעודה</strong>
              <span>הדפסת תפריט מעוצב לשולחן</span>
            </Link>
            <Link to="/favorites" className="feature-tile">
              <strong>השולחן שלי</strong>
              <span>
                {favorites.length} מועדפים · {recent.length} נצפו לאחרונה
              </span>
            </Link>
          </div>
          </Reveal>
        </div>
      </section>

      <section className="section" id="categories" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section__head">
            <div>
              <h2 className="section__title">לפי קטגוריה</h2>
              <p className="section__sub">מסלול מלא לשולחן השבת — מהקידוש ועד הקינוח.</p>
            </div>
            <Link className="btn btn--ghost" to="/browse">
              כל המתכונים ({recipes.length})
            </Link>
          </div>
          <div className="category-rail">
            {categories.map((category) => (
              <Link
                key={category.id}
                className="category-chip"
                to={`/browse?category=${category.id}`}
              >
                <strong>{category.name}</strong>
                <span>{category.description}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="recipes" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section__head">
            <div>
              <h2 className="section__title">נבחרי השולחן</h2>
              <p className="section__sub">נקודת פתיחה מושלמת לארוחה חגיגית.</p>
            </div>
          </div>
          <div className="recipe-grid">
            {featured.map((recipe, index) => (
              <RecipeCard key={recipe.id} recipe={recipe} index={index} />
            ))}
          </div>
        </div>
      </section>

      {recentRecipes.length ? (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="section__head">
              <div>
                <h2 className="section__title">חזרתם לכאן</h2>
                <p className="section__sub">המתכונים שפתחתם לאחרונה.</p>
              </div>
            </div>
            <div className="recipe-grid">
              {recentRecipes.map((recipe, index) =>
                recipe ? <RecipeCard key={recipe.id} recipe={recipe} index={index} /> : null,
              )}
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}
